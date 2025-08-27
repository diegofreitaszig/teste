import { DatePicker } from "components/datepicker";
import { GroupHeader } from "components/GroupHeader";
import { Select } from "components/select";
import {
  add,
  differenceInDays,
  endOfDay,
  isAfter,
  isBefore,
  isEqual,
  isSameDay,
  startOfDay,
  sub,
} from "date-fns";
import React from "react";
import { InputGroup } from "react-bootstrap";
import { Controller } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { getAllTimezones } from "utils";
import Info from "../../../../../../assets/icons/infoTool.svg?react";
import TimezoneIcon from "../../../../../../assets/icons/timezoneGlobal.svg?react";

import { createId } from "@paralleldrive/cuid2";
import { Creatable } from "components/Creatable";
import { useDialog } from "components/dialogModal";
import Loading from "components/loading";
import { FaClock } from "react-icons/fa";
import Switch from "react-switch";
import { toast } from "react-toastify";
import {
  COLORS,
  isWhitelabel,
  orgsWhiteList,
  sessionsFeatureIsEnabled,
} from "services/constants";
import { formatDate } from "utils/date-helper";

import EventCreateHeader from "../../event-create-header";
import { fieldWithoutRef } from "../../field-helper";
import {
  SessionDrawerContextProvider,
  useSessionDrawer,
} from "./components/drawer/context";
import { SessionCard } from "../../../../../../components/sessions-card";
import { SessionsContainer } from "./components/sessions-container";
import { SessionsContent, Text } from "./styles";
import { Tooltip } from "components/tooltip-new";
import { EventSession, SessionDay } from "../../types";
import { useCreateEvent } from "../../event-create-context";

const timezoneOptions = getAllTimezones().map(
  ({ formatted, timezone }, index) => ({
    id: index,
    label: formatted,
    value: timezone,
  })
);

const salesEndOptions = [5, 10, 15, 30, 60, 90, 120].map((value) => ({
  value,
  label: value,
}));

const DaysAndSessionsComponent = () => {
  const { t, i18n } = useTranslation("events");
  const {
    useForm,
    defaultSessionTickets,
    sessionDays,
    setSessionDays,
    handler,
    isLoading,
  } = useCreateEvent();

  const {
    control,
    watch,
    register,
    setValue,
    getValues,
    formState: { errors },
  } = useForm;

  const startDate = watch("dates.start_date");
  const endDate = watch("dates.end_date");
  const hasSessions = watch("dates.has_sessions");
  const isSwitchEnabled = !startDate && !endDate;

  const isOrganizationInWhiteList = orgsWhiteList.includes(
    Number(watch("basic_info.organization.value.id"))
  );
  const dialog = useDialog();

  const handleSetStartDate = (date: Date) => {
    const eventEndDate = getValues("dates.end_date");
    const title = "Dias retirados com sessões existentes";
    const description =
      "Você retirou dias do período que já possuiam ingressos configurados. Ao continuar, as sessões criadas para os dias que saíram serão excluídas. Deseja continuar?";
    const days = differenceInDays(endOfDay(endDate), startOfDay(date));
    const daysArray = Array.from({ length: days + 1 }, (_, i) => {
      const newDate = new Date(date);
      newDate.setDate(newDate.getDate() + i);
      return {
        id: createId(),
        date: newDate,
        title: formatDate(newDate, i18n.language as "pt-BR"),
        sessions: [] as EventSession[],
      };
    });
    let hasExcludedDayWithSession = false;
    const newDays = daysArray.map((day) => {
      const oldDaySession = sessionDays.find((sessionDay) => {
        return isSameDay(day.date, sessionDay.date);
      });
      if (oldDaySession)
        return {
          ...oldDaySession,
          sessions: oldDaySession.sessions.filter((oldSession) => {
            const isSessionWithinNewRange =
              (isBefore(oldSession.endDate, eventEndDate) ||
                isEqual(oldSession.endDate, eventEndDate)) &&
              (isAfter(oldSession.startDate, date) ||
                isEqual(oldSession.startDate, date));
            if (!isSessionWithinNewRange) {
              hasExcludedDayWithSession = true;
            }
            return isSessionWithinNewRange;
          }),
        };
      return day;
    });

    for (const day of sessionDays) {
      if (day.sessions.length <= 0) continue;
      const dayStillExists = newDays.some((d) => d.id === day.id);
      if (!dayStillExists) {
        hasExcludedDayWithSession = true;
      }
    }
    if (hasExcludedDayWithSession) {
      dialog({
        status: "warn",
        title,
        description,
        confirmButtonText: "Continuar e perder alterações",
        showCancelButton: true,
        onConfirm: () => {
          setSessionDays(newDays);
          setValue("dates.start_date", date);
        },
      });
    } else {
      setSessionDays(newDays);
      setValue("dates.start_date", date);
    }
  };

  const handleSetEndDate = (date: Date, type: "day" | "hour") => {
    setValue("dates.end_date", date);
    const eventStartDate = getValues("dates.start_date");
    const title = "Dias retirados com sessões existentes";
    const description =
      "Você retirou dias do período que já possuiam ingressos configurados. Ao continuar, as sessões criadas para os dias que saíram serão excluídas. Deseja continuar?";
    const days = differenceInDays(endOfDay(date), startOfDay(startDate));
    const daysArray = Array.from({ length: days + 1 }, (_, i) => {
      const newDate = new Date(startDate);
      newDate.setDate(newDate.getDate() + i);
      return {
        id: createId(),
        date: newDate,
        title: formatDate(newDate, i18n.language as "pt-BR"),
        sessions: [],
      };
    });
    let hasExcludedDayWithSession = false;
    const newDays = daysArray.map((day) => {
      const oldDaySession = sessionDays.find((sessionDay) => {
        return isSameDay(day.date, sessionDay.date);
      });
      if (oldDaySession)
        return {
          ...oldDaySession,
          sessions: oldDaySession.sessions.filter((oldSession) => {
            const isSessionWithinNewRange =
              (isBefore(oldSession.endDate, date) ||
                isEqual(oldSession.endDate, date)) &&
              (isAfter(oldSession.startDate, eventStartDate) ||
                isEqual(oldSession.startDate, eventStartDate));
            if (!isSessionWithinNewRange) {
              hasExcludedDayWithSession = true;
            }
            return isSessionWithinNewRange;
          }),
        };
      return day;
    });

    for (const day of sessionDays) {
      if (day.sessions.length <= 0) continue;
      const dayStillExists = newDays.some((d) => d.id === day.id);
      if (!dayStillExists) {
        hasExcludedDayWithSession = true;
      }
    }
    if (hasExcludedDayWithSession) {
      dialog({
        status: "warn",
        title: title,
        description: description,
        confirmButtonText: "Continuar e perder alterações",
        showCancelButton: true,
        onConfirm: () => {
          setSessionDays(newDays);
          setValue("dates.end_date", date);
        },
      });
    } else {
      setSessionDays(newDays);
      setValue("dates.end_date", date);
    }
  };

  const drawer = useSessionDrawer();

  const handleClickEmptyCard = (day: SessionDay) => {
    const eventEndDate = getValues("dates.end_date");
    const eventStartDate = getValues("dates.start_date");
    const sessionTicket = defaultSessionTickets.find(
      (sticket) => sticket.id === day.id
    );
    if (sessionTicket) {
      drawer({
        dates: {
          maxDate: eventEndDate,
          minDate: eventStartDate,
          day: day.date,
        },
        isFreshNewSession: true,
        ticketData: sessionTicket,
        onSave: (session, shouldReplicate) => {
          const newSession = {
            ...session,
            id: createId(),
          };
          setSessionDays((prev) => {
            return prev.map((oldDay) => {
              if (shouldReplicate) {
                const baseStart = newSession.startDate;
                const baseEnd = newSession.endDate;
                const startDate = new Date(oldDay.date);
                const endDate = new Date(oldDay.date);
                startDate.setHours(
                  baseStart.getHours(),
                  baseStart.getMinutes(),
                  baseStart.getSeconds()
                );
                endDate.setHours(
                  baseEnd.getHours(),
                  baseEnd.getMinutes(),
                  baseEnd.getSeconds()
                );

                const replicatedSession: EventSession = {
                  ...newSession,
                  startDate,
                  endDate,
                  id: createId(),
                };
                return {
                  ...oldDay,
                  sessions: [...oldDay.sessions, replicatedSession],
                };
              }
              if (oldDay.id === session.dayId) {
                return {
                  ...oldDay,
                  sessions: [...oldDay.sessions, newSession],
                };
              }
              return oldDay;
            });
          });

          return true;
        },
      });
    }
  };

  const handleClickSessionCard = (sessionTicket: EventSession) => {
    drawer({
      ticketData: sessionTicket,
      dates: {
        maxDate: getValues("dates.end_date"),
        minDate: getValues("dates.start_date"),
        day: sessionTicket.startDate,
      },
      onSave: (resulSessionTicket) => {
        setSessionDays((prev) => {
          const oldDays = [...prev];
          return oldDays.map((oldDay) => {
            return {
              ...oldDay,
              sessions: oldDay.sessions.map((oldTicket) => {
                if (oldTicket.id === resulSessionTicket.id) {
                  return {
                    ...resulSessionTicket,
                  };
                } else {
                  return oldTicket;
                }
              }),
            };
          });
        });
        toast.success("Alterações salvas com sucesso!", { theme: "light" });
        return true;
      },
      onDelete: (id) => {
        setSessionDays((prev) => {
          const oldDays = [...prev];
          return oldDays.map((oldDay) => {
            return {
              ...oldDay,
              sessions: oldDay.sessions.filter((session) => session.id !== id),
            };
          });
        });
      },
    });
  };

  return (
    <form id="form-sessions" onSubmit={handler}>
      {isLoading && <Loading title={"Aguarde"} />}
      <EventCreateHeader />
      <div className="mt-4 event-step">
        <div className="col-12 pl-0">
          <div className="card mt-0">
            <div className="card-body">
              <GroupHeader
                title={t("events:createEvent:dateAndTime")}
                tclass="t t-bold"
                description={t("events:createEvent:dateAndTimeDescription")}
                dclass="card-description-black"
                style={{ gap: "8px" }}
                descriptionGray
                hrStyle={{ margin: "8px 0 24px" }}
                hr
              />
              <GroupHeader
                title={t("events:createEvent:dateAndTimeSubTitle")}
                tclass="sub-title"
              />
              <div className="row">
                <div className="col-md-4 mb-3">
                  <Controller
                    control={control}
                    name="dates.start_date"
                    render={({ field }) => {
                      return (
                        <DatePicker
                          leftIcon
                          iconType={"calendar-clock"}
                          showTime
                          showTimeSelect
                          label={t("events:createEvent:startDateLabel")}
                          placeholder={t(
                            "events:createEvent:startDatePlaceholder"
                          )}
                          minDate={new Date()}
                          minTime={
                            isSameDay(new Date(), startDate)
                              ? new Date()
                              : startOfDay(startDate)
                          }
                          maxTime={
                            isSameDay(startDate, endDate)
                              ? sub(endDate, { minutes: 15 })
                              : endOfDay(new Date())
                          }
                          {...fieldWithoutRef(field)}
                          placeholderText={t("events:createEvent:startDate")}
                          onChange={(date) => handleSetStartDate(date)}
                          maxDate={getValues("dates.end_date")}
                          error={errors.dates?.start_date?.message}
                        />
                      );
                    }}
                  />
                </div>
                <div className="col-md-4 mb-3">
                  <Controller
                    name="dates.end_date"
                    control={control}
                    render={({ field }) => {
                      return (
                        <DatePicker
                          label={t("events:createEvent:endDateLabel")}
                          leftIcon
                          iconType={"calendar-clock"}
                          showTime
                          showTimeSelect
                          {...fieldWithoutRef(field)}
                          placeholder={t(
                            "events:createEvent.endDatePlaceholder"
                          )}
                          onChange={(date) => handleSetEndDate(date, "day")}
                          minDate={getValues("dates.start_date") ?? new Date()}
                          minTime={
                            isSameDay(
                              getValues("dates.start_date"),
                              getValues("dates.end_date")
                            )
                              ? add(getValues("dates.start_date"), {
                                  minutes: 15,
                                })
                              : startOfDay(getValues("dates.end_date"))
                          }
                          maxTime={endOfDay(getValues("dates.end_date"))}
                          error={errors.dates?.end_date?.message}
                        />
                      );
                    }}
                  />
                </div>
                <div className="col-md-4 col-12 mb-3">
                  <label className="form-label">
                    {t("events:createEvent:timezone")}
                  </label>
                  <InputGroup>
                    <InputGroup.Prepend>
                      <InputGroup.Text>
                        <TimezoneIcon />
                      </InputGroup.Text>
                    </InputGroup.Prepend>
                    <Controller
                      control={control}
                      name="dates.timezone"
                      render={({ field }) => {
                        return (
                          <Select
                            className="col p-0"
                            placeholder={t("events:createEvent:timezone")}
                            styles={{
                              control: (provider) => ({
                                ...provider,
                                borderRadius: "0 0.375rem 0.375rem 0",
                              }),
                            }}
                            options={timezoneOptions}
                            components={{
                              IndicatorSeparator: () => null,
                            }}
                            {...fieldWithoutRef(field)}
                          />
                        );
                      }}
                    />
                  </InputGroup>
                </div>
              </div>

              {!isWhitelabel &&
                (sessionsFeatureIsEnabled || isOrganizationInWhiteList) && (
                  <div className="d-flex">
                    <div className="d-flex align-items-center">
                      <Tooltip
                        text="Escolha as datas de inicio e fim do evento"
                        hideTooltip={!isSwitchEnabled}
                      >
                        <Switch
                          handleDiameter={16}
                          onColor="#75d1f2"
                          onHandleColor={COLORS.middleBlue}
                          offColor={
                            isSwitchEnabled ? COLORS.darkGray : COLORS.weakGray
                          }
                          boxShadow="0px 1px 3px 0px #4C4E641F"
                          activeBoxShadow="0px 1px 3px 0px #4C4E641F"
                          offHandleColor={COLORS.white}
                          height={10}
                          width={26}
                          uncheckedIcon={false}
                          checkedIcon={false}
                          checked={!!hasSessions}
                          onChange={() =>
                            setValue("dates.has_sessions", !hasSessions)
                          }
                          disabled={isSwitchEnabled}
                        />
                      </Tooltip>
                      <label className="ml-2 mb-0" htmlFor="react_switch_event">
                        {t("events:createEvent:hasSessionsDescription")}
                      </label>
                      <Tooltip
                        wrapperClassName="ml-1"
                        text="Ao habilitar, você define horários para cada dia e seleciona os ingressos a serem vendidos em cada sessão."
                      >
                        <Info width={"1rem"} height={"1rem"} />
                      </Tooltip>
                      <input
                        type="checkbox"
                        style={{ display: "none" }}
                        {...register("dates.has_sessions")}
                      />
                    </div>
                  </div>
                )}

              <div className="row mt-4">
                <div className="col-12">
                  <GroupHeader
                    title={t("events:createEvent:salesEventDate")}
                    tclass="sub-title"
                  />
                </div>
                <div className="col-12">
                  <div className="d-flex flex-column">
                    <label className="form-label mb-2">
                      {t("events:createEvent:endSalesDate")}
                    </label>
                    <InputGroup>
                      <InputGroup.Prepend>
                        <InputGroup.Text>
                          <FaClock />
                        </InputGroup.Text>
                      </InputGroup.Prepend>
                      <Controller
                        control={control}
                        name="dates.end_sales_amount"
                        render={({ field }) => {
                          return (
                            <Creatable
                              options={salesEndOptions}
                              placeholder={t(
                                "events:createEvent:endSalesDatePlaceholder"
                              )}
                              formatCreateLabel={(inputValue) =>
                                `${t(
                                  "global:creatableCreateLabel"
                                )} "${inputValue}"`
                              }
                              styles={{
                                control: (provider) => ({
                                  ...provider,
                                  borderRadius: "0 0.375rem 0.375rem 0",
                                  minWidth: "200px",
                                }),
                              }}
                              {...fieldWithoutRef(field)}
                              error={errors?.dates?.end_sales_amount?.message}
                            />
                          );
                        }}
                      />
                      <div className="d-flex align-items-center">
                        <Text className="ml-2">
                          {hasSessions
                            ? t(
                                "events:createEvent:endSalesDateSessionsDescription"
                              )
                            : t("events:createEvent:endSalesDateDescription")}
                        </Text>
                      </div>
                    </InputGroup>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {hasSessions && (
            <div className="card mt-0">
              <div className="card-body">
                <GroupHeader
                  title={t("events:createEvent.addSessions")}
                  tclass="t t-bold"
                  dclass="card-description-black"
                  description={t("events:createEvent.addSessionsDescription")}
                  style={{ gap: "8px" }}
                  descriptionGray
                  hrStyle={{ margin: "8px 0 24px" }}
                  hr
                />
                <SessionsContent>
                  {sessionDays.map((day, i) => {
                    return (
                      <SessionsContainer title={day.title} key={i}>
                        <>
                          {day.sessions.length > 0 &&
                            [...day.sessions]
                              .sort(
                                (a, b) =>
                                  b.startDate.getDate() - a.startDate.getDate()
                              )
                              .map((sessionTicket, i) => {
                                const { activeLots, activeTickets } =
                                  sessionTicket.sectors.reduce(
                                    (acc, sector) => {
                                      sector.lots.forEach((lot) => {
                                        let lotHasActiveTicket = false;
                                        lot.ticketTypes.forEach((tt) => {
                                          if (tt.isSelected) {
                                            lotHasActiveTicket = true;
                                            acc.activeTickets += 1;
                                          }
                                        });
                                        if (lotHasActiveTicket) {
                                          acc.activeLots += 1;
                                        }
                                      });
                                      return acc;
                                    },
                                    {
                                      activeLots: 0,
                                      activeTickets: 0,
                                    }
                                  );
                                return (
                                  <div
                                    className="col-12 col-md-6 col-lg-4 w-full p-1"
                                    key={i}
                                  >
                                    <SessionCard
                                      key={i}
                                      startTime={sessionTicket.startDate}
                                      endTime={sessionTicket.endDate}
                                      linkedLotsAmount={activeLots}
                                      linkedTicketsAmount={activeTickets}
                                      onClick={() =>
                                        handleClickSessionCard(sessionTicket)
                                      }
                                    />
                                  </div>
                                );
                              })}
                          <div
                            className="col-12 col-md-6 col-lg-4 w-full p-1"
                            key={i}
                          >
                            <SessionCard
                              key={createId()}
                              isEmpty
                              onClick={() => handleClickEmptyCard(day)}
                            />
                          </div>
                        </>
                      </SessionsContainer>
                    );
                  })}
                </SessionsContent>
              </div>
            </div>
          )}
        </div>
      </div>
    </form>
  );
};

export const DaysAndSessions = () => {
  return (
    <SessionDrawerContextProvider>
      <DaysAndSessionsComponent />
    </SessionDrawerContextProvider>
  );
};
