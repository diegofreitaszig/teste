import {
  SectorLotTicket,
  SectorTicket,
} from "pages/common-area/events/event-create/store";
import New_api from "services/NewApi";

export type ISession = {
  id: number;
  start_date: string;
  end_date: string;
  event_id: number;
  value: any;
  value_type: any;
  status: number;
  is_passport: number;
  created_at: string;
  updated_at: string;
  sectorLots: {
    id: number;
    session_id: number;
    event_sector_lot_id: number;
    status: number;
    created_at: string;
    updated_at: string;
    auto_disabled_at: any;
    event_sector_lot: {
      id: number;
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
      event_sector: {
        id: number;
        name: string;
        event_id: number;
        created_at: string;
        updated_at: string;
        is_passport: number;
        seats_category_id: any;
        sector_index: number;
      };
      session_tickets: {
        id: number;
        session_id: number;
        event_sector_lot_id: number;
        ticket_type_id: number;
        status: number;
        created_at: string;
        updated_at: string;
        ticket_type: TicketType;
      }[];
    };
  }[];
};

export interface ISector {
  id: number;
  name: string;
  event_id: number;
  created_at: string;
  updated_at: string;
  is_passport: number;
  seats_category_id: any;
  sector_index: number;
  event_sector_lots: EventSectorLot[];
}

export interface EventSectorLot {
  id: number;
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
  ticket_types: TicketType[];
}

export interface Lot {
  id: number;
  name: string;
  event_id: number;
  created_at: string;
  updated_at: string;
  expiration: string;
}

export interface TicketType {
  id: number;
  name: string;
  discount: number;
  amount: number;
  sold_amount: number;
  event_sector_lot_id: number;
  created_at: string;
  updated_at: string;
  active: boolean;
  is_public: boolean;
  min_purchase: number;
  max_purchase: any;
  discount_type: string;
}

const sectorLotMapper = (data: ISector[]): SectorLotTicket[] => {
  return (
    data?.map((sec) => ({
      id: sec.id,
      name: sec.name,
      lots: sec.event_sector_lots.map((esl) => ({
        id: esl.lot_id,
        name: esl.lot.name,
        price: esl.price.toString(),
        amount: esl.amount,
        expiration: new Date(esl?.expiration),
        sales_channel: "events:all",
        ticketTypes: esl.ticket_types.map((tt) => ({
          id: tt.id,
          name: tt.name,
          price: esl.price.toString(),
          isSelected: false,
          refId: tt.id,
          amount: esl.amount,
          discount: tt.discount,
        })),
      })),
    })) ?? []
  );
};

const sectorTicketMapper = (data: ISector[]): SectorTicket[] => {
  return (
    data?.map((sec) => ({
      id: sec.id,
      name: sec.name,
      tickets: sec.event_sector_lots.flatMap((esl) =>
        esl.ticket_types.map((tt) => ({
          id: tt.id,
          discount: tt.discount,
          name: tt.name,
          refId: sec.id,
          isActive: true,
          amount: tt.amount,
        }))
      ),
    })) ?? []
  );
};

export const loadSectorLots = async (eventId: number) => {
  try {
    const { data } = await New_api.get<ISector[]>(
      `events/${eventId}/sector-lots`
    );
    return {
      sectorLots: sectorLotMapper(data),
      sectorTickets: sectorTicketMapper(data),
    };
  } catch (error) {
    console.log(" error:", error);
    throw error;
  }
};

export const deleteSessions = async (sessionIds: number[]) => {
    await New_api.delete(`sessions/batch`, {
      data: {
        session_ids: sessionIds,
      },
    });  
};
