/* eslint-disable react-hooks/exhaustive-deps */

import { differenceInMinutes } from "date-fns";
import { useSwal } from "hooks/swal";
import {
  SectorLotTicket,
  SectorTicket,
} from "pages/common-area/events/event-create/store";
import {
  EventSession,
  IdType,
  SessionDay,
} from "pages/common-area/events/event-create/types";
import { getSessionDaysData } from "pages/common-area/events/event-edit/cards/daysAndSessions/services/helpers";
import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { useTranslation } from "react-i18next";
import { getAllTimezones } from "utils";
import { EventDetails } from "../../types";
import {
  EventSessionsManager,
  SessionCreator,
  SessionUpdater,
} from "./entities";
import { loadSectorLots } from "./services";

const timezoneOptions = getAllTimezones().map(
  ({ formatted, timezone }, index) => ({
    id: index,
    label: formatted,
    value: timezone,
  })
);
interface EventContextType {
  sessionDays: SessionDay[];
  setSessionDays: React.Dispatch<React.SetStateAction<SessionDay[]>>;
  loading: boolean;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
  sectorLots: SectorLotTicket[];
  setSectorLots: React.Dispatch<React.SetStateAction<SectorLotTicket[]>>;
  sectorTickets: SectorTicket[];
  setSectorTickets: React.Dispatch<React.SetStateAction<SectorTicket[]>>;
  deletedSessions: IdType[];
  setDeletedSessions: React.Dispatch<React.SetStateAction<IdType[]>>;
  createdSessions: EventSession[];
  setCreatedSessions: React.Dispatch<React.SetStateAction<EventSession[]>>;
  salesEndOffset?: Select<number>;
  setSalesEndOffset: React.Dispatch<React.SetStateAction<Select<number>>>;
  event: Omit<EventDetails, "sails_limit" | "timezone"> & {
    sales_end_date: Date;
    timezone: (typeof timezoneOptions)[number];
  };
  setEvent: React.Dispatch<
    React.SetStateAction<
      Omit<EventDetails, "sails_limit" | "timezone"> & {
        sales_end_date: Date;
        timezone: (typeof timezoneOptions)[number];
      }
    >
  >;
  handler: (sessions?: SessionDay[]) => Promise<void>;
  formError: string;
  saveSession: ({
    sessions,
    createdSessions,
    deletedSessions,
  }: {
    sessions: SessionDay[];
    createdSessions: EventSession[];
    deletedSessions: IdType[];
  }) => Promise<void>;
  updateSession: ({
    endDate,
    sessionId,
    startDate,
    ticketTypes,
  }: {
    sessionId: number;
    startDate: Date;
    endDate: Date;
    ticketTypes: number[];
  }) => Promise<void>;
  createSessions: (sessions: EventSession[]) => Promise<void>;
}

type Select<T> = {
  label: string | number;
  value: T;
};
const getEndSalesDateMinutesAfterEventStart = (
  eventStartDate: Date,
  endSalesDate: Date
) => {
  const difference = differenceInMinutes(endSalesDate, eventStartDate);
  return difference;
};

export const EventContext = createContext<EventContextType | null>(null);

export const EditEventProvider = ({ children }: { children: ReactNode }) => {
  const { t, i18n } = useTranslation();
  const [sessionDays, setSessionDays] = useState<SessionDay[]>([]);
  const [loading, setLoading] = useState(false);
  const [sectorLots, setSectorLots] = useState<SectorLotTicket[]>([]);
  const [sectorTickets, setSectorTickets] = useState<SectorTicket[]>([]);
  const [deletedSessions, setDeletedSessions] = useState<IdType[]>([]);
  const [createdSessions, setCreatedSessions] = useState<EventSession[]>([]);
  const [formError, setFormError] = useState("");

  const [event, setEvent] = useState<
    Omit<EventDetails, "sails_limit" | "timezone"> & {
      sales_end_date: Date;
      timezone: (typeof timezoneOptions)[number];
      sales_end_offset: number;
    }
  >(null);
  const [salesEndOffset, setSalesEndOffset] = useState<Select<number>>();
  useEffect(() => {
    if (event?.sales_end_date) {
      const diff = getEndSalesDateMinutesAfterEventStart(
        event.start_date,
        event.sales_end_date
      );
      setSalesEndOffset({
        value: diff,
        label: diff,
      });
    }
  }, [event?.sales_end_date]);
  const swal = useSwal();
  const reset = async () => {
    try {
      setLoading(true);
      await loadData();
      await loadSectorLots(event.id).then((res) => {
        setSectorLots(res.sectorLots);
        setSectorTickets(res.sectorTickets);
      });
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };
  const loadData = async () => {
    const sessionDaysData = await getSessionDaysData(event, i18n.language);
    setSessionDays(sessionDaysData);
  };
  useEffect(() => {
    const hasSessions = event?.has_sessions;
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
  }, [event?.has_sessions, sessionDays]);
  const handler = async () => {
    const eventEditor = new EventSessionsManager({
      createdSessions,
      deletedSessions,
      eventId: event.id,
      oldSessions: sessionDays.flatMap((day) => day.sessions),
      endDate: event.end_date,
      startDate: event.start_date,
      timezone: event.timezone.value,
      hasSessions: event.has_sessions,
      salesEndOffset: salesEndOffset.value,
    });
    try {
      setLoading(true);
      await eventEditor.updateEvent();
      swal.success({
        title: t("global:success"),
        text: t("events:eventEdit.updatedEventSuccessText"),
        icon: "success",
        onConfirm: () => {
          reset();
        },
      });
    } catch (error) {
      console.log(" error:", error);
      swal.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const createSessions = async (sessions: EventSession[]) => {
    const eventEditor = new SessionCreator({
      createdSessions: sessions,
      eventData: {
        id: event.id,
        startDate: event.start_date,
        endDate: event.end_date,
        timezone: event.timezone.value,
        salesEndOffset: salesEndOffset.value,
      },
    });
    await eventEditor.createSession();
  };

  const updateSession = async ({
    endDate,
    sessionId,
    startDate,
    ticketTypes,
  }: {
    sessionId: number;
    startDate: Date;
    endDate: Date;
    ticketTypes: number[];
  }) => {
    const eventUpdater = new SessionUpdater({
      eventData: {
        id: event.id,
        startDate: event.start_date,
        endDate: event.end_date,
        timezone: event.timezone.value,
        salesEndOffset: salesEndOffset.value,
      },
      sessionId,
      startDate,
      endDate,
      ticketTypes,
    });
    await eventUpdater.updateSession();
  };

  const saveSession = async ({
    sessions,
    createdSessions,
    deletedSessions,
  }: {
    sessions: SessionDay[];
    createdSessions: EventSession[];
    deletedSessions: IdType[];
  }) => {
    const eventEditor = new EventSessionsManager({
      createdSessions,
      deletedSessions,
      eventId: event.id,
      oldSessions: sessions.flatMap((day) => day.sessions),
      endDate: event.end_date,
      startDate: event.start_date,
      timezone: event.timezone.value,
      hasSessions: event.has_sessions,
      salesEndOffset: salesEndOffset.value,
    });
    return eventEditor.updateEvent();
  };

  useEffect(() => {
    if (event?.id) {
      loadSectorLots(event.id).then((res) => {
        setSectorLots(res.sectorLots);
        setSectorTickets(res.sectorTickets);
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [event?.id]);

  useEffect(() => {
    if (event?.id) {
      setLoading(true);
      loadData().finally(() => setLoading(false));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [event?.id, sectorLots, sectorTickets]);

  return (
    <EventContext.Provider
      value={{
        createdSessions,
        deletedSessions,
        event,
        loading,
        sectorLots,
        sectorTickets,
        sessionDays,
        setCreatedSessions,
        setDeletedSessions,
        setEvent,
        setLoading,
        setSectorLots,
        setSectorTickets,
        setSessionDays,
        handler,
        setSalesEndOffset,
        salesEndOffset,
        formError,
        saveSession,
        updateSession,
        createSessions,
      }}
    >
      {children}
    </EventContext.Provider>
  );
};

export const useEditEvent = () => {
  const context = useContext(EventContext);
  if (!context) {
    throw new Error("useEventContext must be used within an EventProvider");
  }
  return context;
};
