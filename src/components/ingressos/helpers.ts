import New_api from "services/NewApi";
import { formatCurrency } from "utils";

export interface SessionBySectorLot {
  day: string;
  sessions: Session[];
}

export interface Session {
  id: number;
  startTime: string;
  endTime: string;
  ticketTypeQty: number;
  LotQty: number;
}

export const loadSessionsBySectorLot = async (eslId: number) => {
  const data = await New_api.get<SessionBySectorLot[]>(
    `sessions/grouped?sector_lot_id=${eslId}`
  );
  return data.data;
};
export const loadSessionsByTicketType = async (ticketTypeId: number) => {
  const data = await New_api.get<SessionBySectorLot[]>(
    `sessions/grouped?ticket_type_id=${ticketTypeId}`
  );
  return data.data;
};

export const parseResponseData = (responseData, language) => ({
  eventBatch: {
    id: responseData.lot.id,
    name: responseData.name || responseData.lot.name,
    quantityByBatch: responseData.amount,
    batchClosure:
      responseData.expiration || responseData.lot.expiration || undefined,
    minQuantity: responseData.min_purchase
      ? parseInt(responseData.min_purchase, 10)
      : "",
    maxQuantity: responseData.max_purchase
      ? parseInt(responseData.max_purchase, 10)
      : "",
    hasDocLimit: !!responseData.document_limit,
    docLimit: responseData.document_limit
      ? parseInt(responseData.document_max_purchase, 10)
      : undefined,
    salesChannels: responseData.channels.map((channel) => ({
      label: channel.name,
      value: channel.id,
    })),
  },
  tickets: (responseData.ticket_types || []).map((ticket) => ({
    ...ticket,
    price: formatCurrency(Number(ticket.price), {
      language,
      isCents: true,
    }),
  })),
  sessions: responseData.sessions.map((session) => session.session_id),
});
