export interface PromoCodeResponse {
  id: number;
  code: string;
  type: number;
  value: string;
  value_min: number;
  value_max: number;
  amount: string;
  used: number;
  start_date: string;
  end_date: string;
  active: boolean | null;
  created_at: string;
  updated_at: string;
  event_id: number;
  discount_form: string;
  created_by: number;
  deleted_at: string | null;
  bin_list: string[];
  sessions: number[] | null;
  sales: any | null;
  types: number[] | null;
}

export interface PromoCodeFormData {
  code: string;
  unlimited: boolean;
  amount: string;
  discount_type: string;
  discount_value: string;
  binValidation: boolean;
  discountTickets: string;
  applyDiscountToAllSessions: string; // "all" or "specific"
  types?: { value: number; label: string }[];
  start_date?: Date;
  end_date?: Date;
  bin_codes?: string;
  applyDiscountToSession?: number[];
}

export interface RequestData {
  discount: any;
  types: number[];
  sessions?: number[];
}

export interface TicketLotResponse {
  active: boolean;
  id: number;
  lot: string;
  qty: number;
  qty_max: number;
  sector: string;
  type: string;
  value: number;
}
