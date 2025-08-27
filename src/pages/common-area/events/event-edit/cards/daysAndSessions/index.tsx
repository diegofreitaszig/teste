/* eslint-disable react-hooks/exhaustive-deps */

import { createId } from "@paralleldrive/cuid2";
import { Creatable } from "components/Creatable";
import { DatePicker } from "components/datepicker";
import { useDialog } from "components/dialogModal";
import { GroupHeader } from "components/GroupHeader";
import Loading from "components/loading";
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
} from "date-fns";
import { useSessionDrawer } from "pages/common-area/events/event-create/event-create-steps/days-sessions/components/drawer/context";
import { getSessionDaysData } from "pages/common-area/events/event-edit/cards/daysAndSessions/services/helpers";
import React, { useEffect, useMemo, useState } from "react";
import { InputGroup } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import { FaClock } from "react-icons/fa";
import { useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import styled from "styled-components";
import { getAllTimezones } from "utils";
import { formatDate } from "utils/date-helper";
import TimezoneIcon from "../../../../../../assets/icons/timezoneGlobal.svg?react";
import { SessionCard } from "../../../../../../components/sessions-card";
import { SessionsContainer } from "../../../event-create/event-create-steps/days-sessions/components/sessions-container";
import { SessionsContent } from "../../../event-create/event-create-steps/days-sessions/styles";
import { EventSession, SessionDay } from "../../../event-create/types";
import { useEditEvent } from "./context";
import { deleteSessions } from "./services";
import { deleteSession } from "./services/delete-session";

const timezoneOptions = getAllTimezones().map(
  ({ formatted, timezone }, index) => ({
    id: index,
    label: formatted,
    value: timezone,
  })
);

export const Text = styled.p`
  font-family: Roboto;
  font-weight: 400;
  font-size: 15px;
  line-height: 24px;
  letter-spacing: 0%;
  color: #4f6c7c;
`;
const salesEndOptions = [5, 10, 15, 30, 60, 90, 120].map((value) => ({
  value,
  label: value,
}));

export const DaysAndSessions = () => {
  const [preloadedSession, setPreloadedSession] = useState(undefined);
  const location = useLocation<{ sessionId: number }>();
  const [sessionId, setSessionId] = useState(location.state?.sessionId);

  const { t, i18n } = useTranslation();
  const {
    event,
    loading,
    sectorLots,
    sessionDays,
    setEvent,
    setSessionDays,
    salesEndOffset,
    setSalesEndOffset,
    updateSession,
    createSessions,
  } = useEditEvent();

  useEffect(() => {
    if (sessionId && sessionDays.length > 0) {
      const sessionTicket = sessionDays
        .flatMap((day) => day.sessions)
        .find((session) => session.id === Number(sessionId));
      if (sessionTicket?.sectors?.length) {
        setPreloadedSession(sessionTicket);
        setSessionId(null);
      }
    }
  }, [sessionId, sessionDays]);
  const drawer = useSessionDrawer();

  const defaultSessionTickets = useMemo<EventSession[]>(() => {
    return sessionDays
      ? sessionDays?.map((session) => {
          return {
            id: session.id,
            dayId: session.id,
            startDate: isSameDay(new Date(), session.date)
              ? new Date()
              : startOfDay(session.date),
            endDate: endOfDay(session.date),
            amount: 0,
            sectors: sectorLots.map((sectorLot) => {
              return {
                id: sectorLot.id,
                name: sectorLot.name,
                lots: sectorLot.lots,
              };
            }),
          };
        })
      : [];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionDays]);

  const handleClickEmptyCard = (day: SessionDay) => {
    const sessionTicket = defaultSessionTickets.find(
      (sticket) => sticket.id === day.id
    );
    if (sessionTicket) {
      drawer({
        dates: {
          maxDate: event.end_date,
          minDate: event.start_date,
          day: day.date,
        },
        isFreshNewSession: true,
        ticketData: sessionTicket,
        onSave: async (session, shouldReplicate) => {
          const sessionId = createId();
          const newSession = {
            ...session,
            id: sessionId,
          };

          let newSessions: EventSession[] = [];
          newSessions.push(newSession);
          if (shouldReplicate) {
            newSessions = [];
            const oldDays = [...sessionDays];
            oldDays.forEach((oldDay) => {
              const startDate = new Date(oldDay.date);
              const endDate = new Date(oldDay.date);
              startDate.setHours(
                newSession.startDate.getHours(),
                newSession.startDate.getMinutes(),
                newSession.startDate.getSeconds()
              );
              endDate.setHours(
                newSession.endDate.getHours(),
                newSession.endDate.getMinutes(),
                newSession.endDate.getSeconds()
              );
              const session: EventSession = {
                ...newSession,
                startDate,
                endDate,
                id: createId(),
              };
              newSessions.push(session);
            });
          }

          try {
            await createSessions(newSessions);
            const sessionsLoaded = await getSessionDaysData(
              event,
              i18n.language
            );
            setSessionDays(sessionsLoaded);
            toast.success("Alterações salvas com sucesso!", {
              theme: "light",
            });
            return true;
          } catch (error) {
            toast.error("Erro ao salvar alterações", { theme: "light" });
            return false;
          }
        },
      });
    }
  };
  useEffect(() => {
    if (preloadedSession) {
      const sessionTicket = preloadedSession;
      drawer({
        ticketData: sessionTicket,
        dates: {
          maxDate: event.end_date,
          minDate: event.start_date,
          day: sessionTicket.startDate,
        },
        onSave: async (resulSessionTicket) => {
          try {
            await updateSession({
              endDate: resulSessionTicket.endDate,
              sessionId: Number(resulSessionTicket.id),
              startDate: resulSessionTicket.startDate,
              ticketTypes: resulSessionTicket.sectors.flatMap((sector) =>
                sector.lots.flatMap((lot) =>
                  lot.ticketTypes
                    .filter((tt) => tt.isSelected)
                    .map((ticket) => Number(ticket.id))
                )
              ),
            });
            const sessionsLoaded = await getSessionDaysData(
              event,
              i18n.language
            );
            setSessionDays(sessionsLoaded);
            toast.success("Alterações salvas com sucesso!", {
              theme: "light",
            });
            return true;
          } catch (error) {
            toast.error("Erro ao salvar alterações", { theme: "light" });
            return false;
          }
        },
        onDelete: async (id) => {
          try {
            await deleteSession(Number(id));
            const sessionsLoaded = await getSessionDaysData(
              event,
              i18n.language
            );
            setSessionDays(sessionsLoaded);
            toast.success("Sessão deletada com sucesso!", { theme: "light" });
          } catch (error) {
            console.log(" error:", error);
            toast.error(t("backend:SESSION_HAS_ORDERS"), { theme: "light" });
          }
        },
      });
    }
  }, [preloadedSession]);
  const handleClickSessionCard = (sessionTicket: EventSession) => {
    drawer({
      ticketData: sessionTicket,

      dates: {
        maxDate: event.end_date,
        minDate: event.start_date,
        day: sessionTicket.startDate,
      },
      onSave: async (resulSessionTicket) => {
        try {
          await updateSession({
            endDate: resulSessionTicket.endDate,
            sessionId: Number(resulSessionTicket.id),
            startDate: resulSessionTicket.startDate,
            ticketTypes: resulSessionTicket.sectors.flatMap((sector) =>
              sector.lots.flatMap((lot) =>
                lot.ticketTypes
                  .filter((tt) => tt.isSelected)
                  .map((ticket) => Number(ticket.id))
              )
            ),
          });
          const sessionsLoaded = await getSessionDaysData(event, i18n.language);
          setSessionDays(sessionsLoaded);
          toast.success("Alterações salvas com sucesso!", {
            theme: "light",
          });
          return true;
        } catch (error) {
          toast.error("Erro ao salvar alterações", { theme: "light" });
          return false;
        }
      },
      onDelete: async (id) => {
        try {
          await deleteSession(Number(id));
          const sessionsLoaded = await getSessionDaysData(event, i18n.language);
          setSessionDays(sessionsLoaded);
          toast.success("Sessão deletada com sucesso!", { theme: "light" });
        } catch (error) {
          console.log(" error:", error);
          toast.error(t("backend:SESSION_HAS_ORDERS"), { theme: "light" });
        }
      },
    });
  };

  const dialog = useDialog();

  const handleSetEventDate = (type: "start" | "end", date: Date) => {
    const title = "Dias retirados com sessões existentes";
    const eventStartDate = type === "start" ? date : event.start_date;
    const eventEndDate = type === "end" ? date : event.end_date;

    const days = differenceInDays(
      endOfDay(eventEndDate),
      startOfDay(eventStartDate)
    );
    const daysArray = Array.from({ length: days + 1 }, (_, i) => {
      const newDate = new Date(eventStartDate);
      newDate.setDate(newDate.getDate() + i);
      return {
        id: createId(),
        date: startOfDay(newDate),
        title: formatDate(newDate, i18n.language as "pt-BR"),
        sessions: [] as EventSession[],
      };
    });

    let hasExcludedDayWithSession = false;
    const outRangedSessionIds: number[] = [];

    const newDays = daysArray.map((day) => {
      const oldDaySession = sessionDays.find((sessionDay) =>
        isSameDay(day.date, sessionDay.date)
      );

      if (oldDaySession) {
        return {
          ...oldDaySession,
          sessions: oldDaySession.sessions.filter((oldSession) => {
            const isSessionWithinNewRange =
              (isBefore(oldSession.endDate, eventEndDate) ||
                isEqual(oldSession.endDate, eventEndDate)) &&
              (isAfter(oldSession.startDate, eventStartDate) ||
                isEqual(oldSession.startDate, eventStartDate));

            if (!isSessionWithinNewRange) {
              hasExcludedDayWithSession = true;
              outRangedSessionIds.push(Number(oldSession.id));
            }
            return isSessionWithinNewRange;
          }),
        };
      }

      return day;
    });

    for (const day of sessionDays) {
      if (day.sessions.length <= 0) continue;
      const dayStillExists = newDays.some((d) => d.id === day.id);
      if (!dayStillExists) {
        hasExcludedDayWithSession = true;
        day.sessions.forEach((session) => {
          outRangedSessionIds.push(Number(session.id));
        });
      }
    }

    const applyUpdate = () => {
      if (type === "start") {
        setEvent((prev) => ({ ...prev, start_date: date }));
      } else {
        setEvent((prev) => ({ ...prev, end_date: date }));
      }
      setSessionDays(newDays);
    };

    if (hasExcludedDayWithSession) {
      dialog({
        status: "warn",
        title,
        description: t("events:editEvent:removeDaysWithSessions"),
        confirmButtonText: "Continuar e perder alterações",
        showCancelButton: true,
        onConfirm: async () => {
          try {
            await deleteSessions(outRangedSessionIds);
            applyUpdate();
          } catch (error) {
            console.log("error:", error);
            toast.error(t(`backend:SESSION_HAS_ORDERS`), { theme: "light" });
          }
        },
      });
    } else {
      applyUpdate();
    }
  };

  return (
    <>
      <div className="container-fluid mt-4">
        <div className="card">
          <div className="card-body large-padding-card">
            <GroupHeader
              title={t("events:createEvent:dateAndTime")}
              tclass="t t-bold"
              description={t("events:createEvent:dateAndTimeDescription")}
              dclass="card-description-black"
              style={{ gap: "8px" }}
              hrStyle={{ margin: "8px 0 24px" }}
              descriptionGray
              hr
            />
            <GroupHeader
              title={t("events:createEvent:dateAndTimeSubTitle")}
              tclass="sub-title"
            />
            <div className="form-row">
              <div className="col-md-4 mb-3">
                <DatePicker
                  leftIcon
                  iconType="calendar-clock"
                  label={t("events:createEvent:startDate")}
                  showTimeSelect
                  showTime
                  minDate={new Date()}
                  placeholderText={t(
                    "components:datepicker.startDatePlaceholder"
                  )}
                  value={event.start_date}
                  onChange={(date) => handleSetEventDate("start", date)}
                  maxDate={event.end_date}
                />
              </div>
              <div className="col-md-4 mb-3">
                <DatePicker
                  leftIcon
                  showTimeSelect
                  showTime
                  iconType="calendar-clock"
                  label={t("events:createEvent:endDateLabel")}
                  placeholderText={t("components:datepicker.endDate")}
                  value={event.end_date}
                  minDate={event.start_date}
                  onChange={(date) => handleSetEventDate("end", date)}
                />
              </div>
              <div className="form-group col-md-4 col-12">
                <label className="form-label">Fuso horário</label>
                <InputGroup>
                  <InputGroup.Prepend>
                    <InputGroup.Text>
                      <TimezoneIcon />
                    </InputGroup.Text>
                  </InputGroup.Prepend>
                  <Select
                    className="col p-0"
                    placeholder={t("events:createEvent:timezone")}
                    styles={{
                      control: (provider) => ({
                        ...provider,
                        borderRadius: "0 0.375rem 0.375rem 0",
                      }),
                    }}
                    value={event.timezone}
                    options={timezoneOptions}
                    components={{
                      IndicatorSeparator: () => null,
                    }}
                    onChange={(value: typeof timezoneOptions[number]) => {
                      setEvent((prev) => ({ ...prev, timezone: value }));
                    }}
                  />
                </InputGroup>
              </div>
            </div>

            <div className="mt-2">
              <GroupHeader
                title={t("events:createEvent:salesEventDate")}
                tclass="sub-title"
                style={{ paddingTop: "24px" }}
              />
            </div>
            <div className="form-row">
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
                    <Creatable
                      options={salesEndOptions}
                      placeholder={t(
                        "events:createEvent:endSalesDatePlaceholder"
                      )}
                      formatCreateLabel={(inputValue) =>
                        `${t("global:creatableCreateLabel")} "${inputValue}"`
                      }
                      styles={{
                        control: (provider) => ({
                          ...provider,
                          borderRadius: "0 0.375rem 0.375rem 0",
                          minWidth: "200px",
                        }),
                      }}
                      value={salesEndOffset}
                      isMulti={false}
                      onChange={(value) => {
                        setSalesEndOffset(value);
                        setEvent((prev) => ({
                          ...prev,
                          sales_end_date: add(event.start_date, {
                            minutes: value?.value ?? 0,
                          }),
                        }));
                      }}
                    />
                    <div className="d-flex align-items-center">
                      <Text className="ml-2">
                        {event.has_sessions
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

        {event.has_sessions && (
          <div className="card">
            <div className="card-body">
              <>
                <GroupHeader
                  title={t("events:createEvent.addSessions")}
                  tclass="t t-bold"
                  dclass="card-description-black"
                  description={t("events:createEvent.addSessionsDescription")}
                  style={{ gap: "8px" }}
                  hrStyle={{ margin: "8px 0 24px" }}
                  descriptionGray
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
                                const {
                                  activeLots,
                                  activeTickets,
                                } = sessionTicket.sectors.reduce(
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
              </>
            </div>
          </div>
        )}
      </div>
      {loading && <Loading title={"Aguarde"} />}
    </>
  );
};
