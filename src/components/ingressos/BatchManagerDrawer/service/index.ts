import Swal from "sweetalert2";
import { FormData, SaleChannel } from "../types";
import { Session } from "services/sessions";
import New_api from "../../../../services/NewApi";
import { valueFromCurrency } from "utils";

export async function fetchSalesChannels(
  errorAlert: string
): Promise<SaleChannel[]> {
  try {
    const data = await New_api.get<
      {
        id: number;
        name: string;
      }[]
    >("/ticket-sales-channel").then(
      (res) =>
        res.data.map((channel) => ({
          label: channel.name,
          value: channel.id,
        })) as SaleChannel[]
    );

    return data;
  } catch (error) {
    Swal.fire(errorAlert, "", "warning");
    return [];
  }
}

export async function fetchSessions(
  errorAlert: string,
  eventId: number
): Promise<Session[]> {
  try {
    const data = await New_api.get(`sessions/grouped?event_id=${eventId}`)
      .then((res) => res.data)
      .catch(() => {
        Swal.fire(errorAlert, "", "warning");
      });
    return data;
  } catch (error) {
    Swal.fire(errorAlert, "", "warning");
    return [];
  }
}

export async function createLot({
  hasSessions,
  eventId,
  formData,
  sectorId,
}: {
  hasSessions: boolean;
  formData: FormData;
  sectorId: number;
  eventId: number;
}): Promise<void> {
  const { eventBatch, tickets } = formData;

  const payload = {
    name: eventBatch.name,
    qty: eventBatch.quantityByBatch,
    expiration: eventBatch.batchClosure,
    min: eventBatch.minQuantity || null,
    max: eventBatch.maxQuantity || null,
    docLimit: eventBatch.hasDocLimit ? eventBatch.docLimit : 0,
    sectorId,
    salesChannels: eventBatch.salesChannels.map((channel) => channel.value),
    ticketTypes: tickets.map((tt) => {
      return {
        name: tt.name,
        value: valueFromCurrency(tt.price),
        qty: tt.amount,
      };
    }),
    ...(hasSessions && { sessions: formData.sessions }),
  };

  return New_api.post(`/events/${eventId}/lots`, payload);
}

export async function editLot({
  hasSessions,
  formData,
  batchId,
}: {
  hasSessions: boolean;
  formData: FormData;
  batchId: number;
}): Promise<void> {
  const { eventBatch, tickets } = formData;

  const payload = {
    name: eventBatch.name,
    qty: eventBatch.quantityByBatch,
    expiration: eventBatch.batchClosure,
    min: eventBatch.minQuantity || null,
    max: eventBatch.maxQuantity || null,
    docLimit: eventBatch.hasDocLimit ? eventBatch.docLimit : 0,
    salesChannels: eventBatch.salesChannels.map((channel) => channel.value),
    ticketTypes: tickets.map((tt) => ({
      name: tt.name,
      value: valueFromCurrency(tt.price),
      qty: tt.amount,
      id: tt.id,
    })),
    ...(hasSessions && { sessions: formData.sessions }),
  };

  return New_api.put(`/event-sector-lots/${batchId}`, payload);
}
