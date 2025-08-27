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
}

export const loadTickets = async (eventId: number) => {
  const { data } = await New_api.get<IResponse>(
    `events/${eventId}/event_sectors`
  );
  const sectors: MappedData[] = data.sectors.map((sector) => ({
    id: sector.id.toString(),
    esl_id: sector.event_sector_lots[0].id,
    sector: sector.name,
    cpf_max_purchase: sector.event_sector_lots[0].max_purchase,
    cpf_limit: sector.event_sector_lots[0].max_purchase,
    min_purchase: sector.event_sector_lots[0].min_purchase,
    max_purchase: sector.event_sector_lots[0].max_purchase,
    description: sector.event_sector_lots[0].description,
    seats_category_id: sector.seats_category_id?.toString(),
    tickets: sector.event_sector_lots.map((esl) => {
      const eslTotalSold = esl.ticket_types.reduce(
        (acc, type) => type.finished_amount + acc,
        0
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
        value: esl.price,
        sessions: esl.sessions,
        types: esl.ticket_types.map((type) => {
          return {
            id: type.id,
            value: esl.price * (1 - type.discount / 100),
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
};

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
