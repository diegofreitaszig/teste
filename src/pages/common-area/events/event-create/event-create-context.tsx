import { zodResolver } from "@hookform/resolvers/zod";
import { endOfDay, isSameDay, startOfDay } from "date-fns";
import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "react-toastify";
import { useRecoilState } from "recoil";
import { currencies } from "services/constants";
import { getAllTimezones } from "utils";
import { EventBuilderHelper, IResponseCreateEvent } from "./entities";
import { getSchema, priceAmountSchema } from "./event-create-steps/schemas";
import { sectorLotTicketsHelper } from "./helpers";
import {
  formStore,
  SectorLot,
  SectorLotTicket,
  sectorsSelector,
  sessionDaysSelector,
  validationSelector,
} from "./store";
import {
  EventCreateContextType,
  EventSession,
  FormFields,
  NavigationTab,
} from "./types";
// import { parsedInitialData } from "./constants";

const currenciesOptions = currencies.map(({ formatted, value }, index) => ({
  id: index,
  label: formatted,
  value,
}));

const timezoneOptions = getAllTimezones().map(
  ({ formatted, timezone }, index) => ({
    id: index,
    label: formatted,
    value: timezone,
  })
);

export const EventCreateContext = createContext({} as EventCreateContextType);
export const EventCreateProvider = ({ children }) => {
  const [formState, setFormState] = useRecoilState(formStore);
  const [isLoading, setIsLoading] = useState(false);
  const [sectorsStore, setSectorsStore] = useRecoilState(sectorsSelector);
  const [validationStore, setValidationStore] = useRecoilState(
    validationSelector
  );
  const [sessionDays, setSessionDays] = useRecoilState(sessionDaysSelector);
  const [createdEvent, setCreatedEvent] = useState<IResponseCreateEvent>();
  const [tab, setTab] = useState<NavigationTab>("basicInfo");
  const [formError, setFormError] = useState<string>("");
  const schema = useMemo(() => {
    return getSchema(formState.hasNewCategory, formState.isOnline);
  }, [formState.hasNewCategory, formState.isOnline]);
  const form = useForm<FormFields>({
    defaultValues: {
      basic_info: {
        // ...parsedInitialData,
        is_private: false,
        is_online: false,
        currency: currenciesOptions.find((c) => c.value === "BRL"),
      },
      price_amount: {
        absorb_fee: false,
        sectors: formState.sectorStore.sectorLots,
      },
      dates: {
        timezone: timezoneOptions.find((t) => t.value === "America/Sao_Paulo"), // SP timezone,
        has_sessions: false,
      },
    },
    resolver: zodResolver(schema),
  });
  const sectors = useWatch({
    control: form.control,
    name: "price_amount.sectors",
  });

  useEffect(() => {
    const oldSectorLotValues = form.watch("price_amount.sectors");

    const {
      sectorLots,
      sectorLotTickets,
      sectorTickets,
    } = sectorLotTicketsHelper({
      ...sectorsStore,
      oldData: {
        sectorLots: oldSectorLotValues,
        sectorTickets: sectorsStore.sectorTickets,
      },
    });
    form.setValue("price_amount.sectors", sectorLots);
    setFormState((prev) => ({
      ...prev,
      hasManySectors: sectorLots.length > 1,
      sectorStore: {
        ...prev.sectorStore,
        sectorLots,
        sectorLotTickets,
        sectorTickets,
      },
    }));

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    formState.sectorStore.sectors,
    formState.sectorStore.lots,
    formState.sectorStore.ticketTypes,
    tab,
  ]);

  useEffect(() => {
    const oldSectorLotValues = form.watch("price_amount.sectors");
    const { sectorLots, sectorLotTickets } = sectorLotTicketsHelper({
      ...sectorsStore,
      oldData: {
        sectorLots: oldSectorLotValues,
        sectorTickets: sectorsStore.sectorTickets,
      },
    });
    form.setValue("price_amount.sectors", sectorLots);
    setSectorsStore((prev) => ({
      ...prev,
      sectorLots,
      sectorLotTickets,
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sectorsStore.sectorTickets, tab]);

  useEffect(() => {
    form.trigger("price_amount").then((isValid) => {
      if (!isValid) {
        setValidationStore((prev) => ({ ...prev, pricesAndAmount: false }));
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sectorsStore.sectorLots]);

  useEffect(() => {
    setSessionDays((prev) => {
      const oldSessionDays = [...prev];
      return oldSessionDays.map((oldSessionDay) => {
        return {
          ...oldSessionDay,
          sessions: oldSessionDay.sessions.map((session) => {
            const newSectors = sectorsStore.sectorLotTickets.reduce(
              (acc, curSector) => {
                const oldSectorExist = session.sectors.find(
                  (s) => s.id === curSector.id
                );
                if (oldSectorExist) {
                  const newLots = curSector.lots.reduce((acc, curLot) => {
                    const oldLotExists = oldSectorExist.lots.find(
                      (l) => l.id === curLot.id
                    );
                    if (oldLotExists) {
                      const newTickets = curLot.ticketTypes.reduce(
                        (acc, curTicket) => {
                          const oldTicketExists = oldLotExists.ticketTypes.find(
                            (t) => t.id === curTicket.id
                          );
                          if (oldTicketExists) {
                            return [
                              ...acc,
                              {
                                ...oldTicketExists,
                                amount: curLot.amount,
                                price: curTicket.price,
                              },
                            ];
                          }
                          return [
                            ...acc,
                            { ...curTicket, amount: curLot.amount },
                          ];
                        },
                        []
                      );
                      return [
                        ...acc,
                        {
                          ...oldLotExists,
                          ticketTypes: newTickets,
                          amount: curLot.amount,
                        },
                      ];
                    } else {
                      return [...acc, curLot];
                    }
                  }, []);
                  return [...acc, { ...curSector, lots: newLots }];
                } else {
                  return [...acc, curSector];
                }
              },
              [] as SectorLotTicket[]
            );

            const amount = newSectors.reduce((acc, cur) => {
              cur.lots.forEach((lot) => {
                acc += lot.amount;
              });
              return acc;
            }, 0);
            return {
              ...session,
              sectors: newSectors,
              amount,
            };
          }),
        };
      });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sectorsStore.sectorLots, sectors]);
  const navigate = async (tabParam: NavigationTab) => {
    if (tab === tabParam) return;
    const isAtBasicInfo = tab === "basicInfo";
    const isAtPricesAndAmount = tab === "pricesAndAmount";
    if (isAtBasicInfo) {
      const result = await form.trigger("basic_info");
      if (!result) {
        toast.error("Preencha todos os campos obrigatórios");
        return;
      }
      setValidationStore((prev) => ({ ...prev, basicInfo: true }));
    }
    if (isAtPricesAndAmount) {
      const isValid = await form.trigger("price_amount");
      if (isValid) {
        const values = form.getValues();
        const parsed = priceAmountSchema.safeParse(values);
        if (parsed.success) {
          setSectorsStore((prev) => ({
            ...prev,
            sectorLots: parsed.data.sectors as Required<SectorLot[]>,
          }));
        }
      } else {
        setValidationStore((prev) => ({ ...prev, pricesAndAmount: false }));
        if (tabParam === "daysAndSessions") {
          toast.error(
            "Preencha os campos corretamente antes de editar as sessões"
          );
          return;
        }
      }
    }
    setTab(tabParam);
  };

  const defaultSessionTickets = useMemo<EventSession[]>(() => {
    const maxDate = form.watch("dates.end_date");
    const minDate = form.watch("dates.start_date");
    if (!maxDate || !minDate) return [];
    return sessionDays
      ? sessionDays?.map((session) => {
          return {
            id: session.id,
            dayId: session.id,
            startDate: isSameDay(minDate, session.date)
              ? minDate
              : startOfDay(session.date),
            endDate: isSameDay(maxDate, session.date)
              ? maxDate
              : endOfDay(session.date),
            amount: 0,
            sectors: sectorsStore.sectorLotTickets,
          };
        })
      : [];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionDays, sectorsSelector]);
  const formHandler = async (values: FormFields) => {
    setIsLoading(true);
    try {
      const eventBuilder = await EventBuilderHelper.getBuilder(
        values,
        formState
      );
      const publishedEvent = await eventBuilder.publish();
      if (publishedEvent) {
        setCreatedEvent(publishedEvent);
        navigate("publishedEvent");
      }
    } catch (error) {
      console.log("error formHandler:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const hasSessions = form.watch("dates.has_sessions");
    if (hasSessions) {
      const hasAtLeastOneSession =
        sessionDays?.flatMap((day) => day.sessions)?.length > 0;
      if (!hasAtLeastOneSession) {
        setFormError("Preencha pelo menos uma sessão");
      } else {
        setFormError("");
      }
    } else {
      setFormError("");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form.watch("dates.has_sessions"), sessionDays]);

  const handler = form.handleSubmit(formHandler);

  return (
    <EventCreateContext.Provider
      value={{
        navigate,
        tab,
        setValidationStore,
        validationStore,
        createdEvent,
        setCreatedEvent,
        defaultSessionTickets,
        useForm: form,
        formState,
        setFormState,
        sessionDays,
        setSessionDays,
        handler,
        isLoading,
        setIsLoading,
        sectorsStore,
        setSectorsStore,
        formError,
      }}
    >
      {children}
    </EventCreateContext.Provider>
  );
};

export const useCreateEvent = () => {
  return useContext(EventCreateContext);
};
