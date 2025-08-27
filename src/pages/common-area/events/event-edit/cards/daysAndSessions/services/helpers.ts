import { createId } from "@paralleldrive/cuid2";
import { differenceInDays, endOfDay, isSameDay, startOfDay } from "date-fns";
import { EventSession } from "pages/common-area/events/event-create/types";
import {
  loadEventSessions,
  LoadEventSessions,
} from "pages/common-area/events/event-edit/cards/daysAndSessions/services/load-event-sessions";
import { formatDate } from "utils/date-helper";

interface DaysArray {
  id: string;
  date: Date;
  title: string;
  sessions: EventSession[];
}

export const generateDaysArray = (
  startDate: Date,
  endDate: Date,
  language: string
) => {
  const days = differenceInDays(endOfDay(endDate), startOfDay(startDate));
  return Array.from({ length: days + 1 }, (_, i) => {
    const newDate = new Date(startDate);
    newDate.setDate(newDate.getDate() + i);
    return {
      id: createId(),
      date: newDate,
      title: formatDate(newDate, language as "pt-BR"),
      sessions: [] as EventSession[],
    };
  });
};

export const getSessionDays = (
  daysArray: DaysArray[],
  eventSessions: LoadEventSessions
) => {
  return daysArray.map((day) => {
    const sessions = eventSessions.filter((session) => {
      return isSameDay(new Date(session.start_date), day.date);
    });
    return {
      ...day,
      sessions:
        sessions.length > 0
          ? sessions.map((session) => {
              const amount = session.sectorLots.reduce((acc, cur) => {
                acc += cur.lots.reduce((acc, lot) => {
                  if (lot.ticketTypes.some((tt) => tt.enabled)) {
                    acc += lot.amount;
                  }
                  return acc;
                }, 0);
                return acc;
              }, 0);

              return {
                id: session.id,
                dayId: day.id,
                startDate: new Date(session.start_date),
                endDate: new Date(session.end_date),
                amount,
                sectors: session.sectorLots.map((sec) => {
                  return {
                    id: sec.id,
                    name: sec.name,
                    lots: sec.lots.map((lot) => {
                      return {
                        id: lot.id,
                        name: lot.name,
                        amount: lot.amount,
                        ticketTypes: lot.ticketTypes.map((tt) => {
                          return {
                            id: tt.id,
                            name: tt.name,
                            price: tt.price.toFixed(2),
                            isSelected: !!tt.enabled,
                            refId: sec.id,
                            amount: tt.amount,
                            discount: tt.discount,
                          };
                        }),
                      };
                    }),
                  };
                }),
              };
            })
          : [],
    };
  });
};

export const getSessionDaysData = async (
  event: { start_date: Date; end_date: Date; id: number },
  language: string
) => {
  const daysArray = generateDaysArray(
    new Date(event.start_date),
    new Date(event.end_date),
    language
  );
  const eventSessions = await loadEventSessions(event.id);
  return getSessionDays(daysArray, eventSessions);
};
