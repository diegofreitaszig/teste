import { IdType } from "pages/common-area/events/event-create/types";
import New_api from "services/NewApi";

export interface Session {
  id: IdType;
  end_sales_date: Date;
  start_date: Date;
  end_date: Date;
  event_id: number;
  value?: number;
  value_type?: "percent" | "fixed";
  status: number;
  is_passport: number;
  created_at: Date;
  updated_at: Date;
  sectorLots: SectorLot[];
}

export interface SectorLot {
  id: number;
  name: string;
  lots: Lot[];
}

export interface EventSectorLot {
  id: IdType;
  event_sector_id: number;
  lot_id: number;
  event_id: number;
  event_date_location_id: number;
  price: number;
  amount: number;
  created_at: string;
  updated_at: string;
  status: boolean;
  min_purchase: any;
  max_purchase: any;
  document_max_purchase: any;
  document_limit: number;
  description: any;
  name: any;
  expiration: any;
  is_courtesy: number;
  lot: Lot;
  event_sector: EventSector;
  session_tickets: SessionTicket[];
}

export interface Lot {
  id: number;
  name: string;
  amount: number;
  ticketTypes: TicketType[];
}

export interface EventSector {
  id: IdType;
  name: string;
  event_id: number;
  created_at: string;
  updated_at: string;
  is_passport: number;
  seats_category_id: any;
  sector_index: number;
}

export interface SessionTicket {
  id: IdType;
  session_id: number;
  event_sector_lot_id: number;
  ticket_type_id: number;
  status: number;
  created_at: string;
  updated_at: string;
  ticket_type: TicketType;
  enabled: boolean
}

export interface TicketType {
  id: number;
  name: string;
  discount?: number;
  amount: number;
  sold_amount: number;
  event_sector_lot_id: number;
  created_at: string;
  updated_at: string;
  active: boolean;
  is_public: boolean;
  min_purchase: number;
  max_purchase?: number;
  discount_type: string;
  price: number;
  enabled: number;
}

export const loadEventSessions = async (eventId: number) => {
  try {
    const { data } = await New_api.get<{ sessions: Session[] }>(
      `events/${eventId}/sessions`
    );
    return data.sessions;
  } catch (error) {
    return undefined;
  }
};

export type LoadEventSessions = Awaited<ReturnType<typeof loadEventSessions>>;
