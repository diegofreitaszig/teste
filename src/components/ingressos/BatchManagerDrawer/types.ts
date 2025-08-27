export interface SaleChannel {
  label: string;
  value: number;
}

export interface EventBatchFormData {
  name: string;
  quantityByBatch: number;
  batchClosure?: Date;
  minQuantity?: number;
  maxQuantity?: number;
  salesChannels: SaleChannel[];
  hasDocLimit: boolean;
  docLimit?: number;
}

export interface TicketFormData {
  name: string;
  amount: number;
  price: string;
  id?: number;
  hasDescription?: boolean;
}

export interface FormData {
  eventBatch: EventBatchFormData;
  tickets: TicketFormData[];
  sessions: number[];
}
