import { useSwal } from "hooks/swal";
import { SetStateAction } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import api from "services/api";
import New_api from "services/NewApi";

type IResponse = {
  eventData: EventData;
  sectors: Sector[];
};

export interface EventData {
  hasSessions: boolean;
  version: number;
}

export interface Sector {
  id: number;
  name: string;
  event: Event;
  seats_category_id?: number;
  event_sector_lots: EventSectorLot[];
}

export interface Event {
  id: number;
  has_sessions: any;
}

export interface EventSectorLot {
  id: number;
  price: number;
  amount: number;
  status: boolean;
  min_purchase?: number;
  max_purchase?: number;
  description?: string;
  is_courtesy: number;
  lot: Lot;
  sessions: Session[];
  ticket_types: TicketType[];
}

export interface Session {
  id: number;
  session_id: number;
  event_sector_lot_id: number;
  status: number;
  created_at: string;
  updated_at: string;
}

export interface Lot {
  id: number;
  name: string;
  expiration: any;
}

export interface TicketType {
  id: number;
  name: string;
  discount: number;
  amount: number;
  sold_amount: number;
  active: boolean;
  is_public: boolean;
  discount_type: string;
  sessionTicketTypes: any[];
  finished_amount: number;
  price: number;
}

type SessionTicket = {
  id: number;
  session_id: number;
  event_sector_lot_id: number;
  ticket_type_id: number;
  status: number;
  created_at: string;
  updated_at: string;
  enabled: number;
};

export interface MappedData {
  id: string;
  esl_id: number;
  sector: string;
  min_purchase?: number;
  max_purchase?: number;
  cpf_max_purchase: any;
  cpf_limit?: number;
  description?: string;
  seats_category_id?: string;
  tickets: Ticket[];
}

export interface Ticket {
  id: string;
  lot: Lot;
  status: number;
  qty: number;
  total_available: number;
  total_sold: number;
  value: number;
  types: Type[];
  sessions: Session[];
}

export interface Lot {
  name: string;
  expiration: any;
}

export interface Type {
  id: number;
  value: number;
  sold: number;
  qty: number;
  active: number;
  is_public: number;
  available: number;
  type: string;
  sessionTickets: SessionTicket[];
}

type ILoadSessionsResponse = {
  day: string;
  sessions: {
    id: number;
    startTime: string;
    endTime: string;
    ticketTypeQty: number;
    LotQty: number;
  }[];
};

export const useIngressosHelpers = () => {
  const { t } = useTranslation("tickets", { keyPrefix: "configuration" });

  const swal = useSwal();

  const loadTickets = async (eventId: number, sessions: number[]) => {
    try {
      const sessionsString = sessions.length ? sessions.join(",") : "";
      const { data } = await New_api.get<IResponse>(
        `events/${eventId}/event_sectors`,
        {
          params: {
            sessions: sessionsString,
          },
        }
      );

      const sectors: MappedData[] = data.sectors.map((sector) => ({
        id: sector.id.toString(),
        esl_id: sector.event_sector_lots?.[0]?.id,
        sector: sector.name,
        cpf_max_purchase: sector.event_sector_lots?.[0]?.max_purchase,
        cpf_limit: sector.event_sector_lots?.[0]?.max_purchase,
        min_purchase: sector.event_sector_lots?.[0]?.min_purchase,
        max_purchase: sector.event_sector_lots?.[0]?.max_purchase,
        description: sector.event_sector_lots?.[0]?.description,
        seats_category_id: sector.seats_category_id?.toString(),
        tickets: sector.event_sector_lots.map((esl) => {
          const eslTotalSold = esl.ticket_types.reduce(
            (acc, type) => type.finished_amount + acc,
            0
          );
          const highestValueTicket = esl.ticket_types.reduce(
            (max, ticket) => (ticket.price > max.price ? ticket : max),
            esl.ticket_types[0]
          );
          return {
            id: esl.id.toString(),
            lot: {
              id: esl.lot.id,
              name: esl.lot.name,
              expiration: esl.lot.expiration,
            },
            status: esl.status ? 1 : 0,
            qty: esl.amount,
            total_available: esl.amount - eslTotalSold,
            total_sold: eslTotalSold,
            value: highestValueTicket?.price,
            sessions: esl.sessions,
            types: esl.ticket_types.map((type) => {
              return {
                id: type.id,
                value: type.price,
                sold: type.finished_amount,
                qty: type.amount,
                active: type.active ? 1 : 0,
                is_public: type.is_public ? 1 : 0,
                available: type.amount - type.finished_amount,
                type: type.name,
                sessionTickets: type.sessionTicketTypes,
              };
            }),
          };
        }),
      }));

      return { sectors, eventData: data.eventData };
    } catch (error) {
      console.log(" error:", error);
      swal.error({
        title: t("alert.title", {
          error:
            error?.response?.status || t("global:errors.internalServerError"),
        }),
        icon: "error",
        text: t("alert.error-tickets"),
      });
      return { sectors: [], eventData: undefined };
    }
  };

  const loadTicketsFromOldApi = async ({
    eventId,
    setTickets,
    setTotalIngressos,
  }: {
    eventId: number;
    setTickets: React.Dispatch<SetStateAction<any>>;
    setTotalIngressos: React.Dispatch<SetStateAction<any>>;
  }) => {
    try {
      const { data } = await api.get(`/event/tickets/${eventId}`, {
        params: { passports: false },
      });

      if (data.length > 0) {
        setTickets(data);
        const totalIngressosMap = data
          .map((sectors) => sectors.tickets)
          .map((totalTickets) => {
            return totalTickets.map((lotes) => {
              return {
                qty: lotes.qty,
                sold: lotes.total_sold,
                pending: lotes.qty - lotes.total_available + lotes.total_sold,
              };
            });
          })
          .flat();
        let reduced = [];
        if (totalIngressosMap.length > 0) {
          reduced = totalIngressosMap.reduce((previusLote, currentLote) => {
            return {
              qty: previusLote.qty + currentLote.qty,
              sold: previusLote.sold + currentLote.sold,
              pending: previusLote.pending + currentLote.pending,
            };
          });
        }
        setTotalIngressos(reduced);
      }
    } catch (error) {
      swal.error({
        title: t("alert.title", {
          error:
            error?.response?.status || t("global:errors.internalServerError"),
        }),
        icon: "error",
        text: t("alert.error-tickets"),
      });
    }
  };

  const loadSessions = async (eventId: number) => {
    try {
      const { data } = await New_api.get<ILoadSessionsResponse>(
        `sessions/grouped?event_id=${eventId}`
      );
      return data;
    } catch (error) {
      console.log(" error:", error);
      toast.error("Erro ao carregar as sessões");
    }
  };

  return {
    loadTickets,
    loadTicketsFromOldApi,
    loadSessions,
  };
};
