import { createId } from "@paralleldrive/cuid2";
import { PriceAmountFields } from "pages/common-area/events/event-create/event-create-steps/schemas";
import {
  BasicInfoStore,
  IdType,
  SessionDay,
} from "pages/common-area/events/event-create/types";
import { atom, selector, SetterOrUpdater } from "recoil";

interface TicketType {
  id: IdType;
  name: string;
  discount: number;
}

interface Sector {
  id: IdType;
  name: string;
}

interface Lot {
  id: IdType;
  name: string;
}

export interface SectorLot extends Sector {
  lots: Array<
    Lot & {
      price: string;
      amount: number;
      expiration: Date;
      sales_channel: string;
    }
  >;
}

export interface SectorLotTicket {
  id: IdType;
  name: string;
  lots: {
    id: IdType;
    name: string;
    amount: number;
    ticketTypes: {
      id: IdType;
      name: string;
      price: string;
      isSelected: boolean;
      amount: number;
      refId: IdType;
      discount: number;
    }[];
  }[];
}

export interface SectorTicket extends Sector {
  tickets: Array<
    TicketType & { isActive: boolean; refId: IdType; amount: number }
  >;
}

export type SectorsStore = {
  sectors: Sector[];
  lots: Lot[];
  ticketTypes: TicketType[];
  sectorTickets: SectorTicket[];
  sectorLots: SectorLot[];
  sectorLotTickets: SectorLotTicket[];
};

export type ValidationStore = {
  basicInfo: boolean;
  description: boolean;
  sectors: boolean;
  pricesAndAmount: boolean;
};

export type SessionsStore = {
  timezone: string;
  start_date: Date;
  end_date: Date;
  sales_end_date: Date;
  sessionDays: SessionDay[];
  has_sessions: boolean;
};
export interface EventCreationStore {
  basicInfo: BasicInfoStore;
  validatedData: ValidationStore;
  sectorsInformations: SectorsStore;
  sessions: SessionsStore;
  pricesAndAmounts: PriceAmountFields;
}

export type EventCreationSetter = SetterOrUpdater<EventCreationStore>;

export interface FormStore {
  sessionDays: SessionDay[];
  sponsors: {
    name: string;
    url: string;
    category: string;
    logo_url: string;
  }[];
  verticalBanner?: {
    file: string | ArrayBuffer;
    previewUrl: string;
  };
  hasNewCategory: boolean;
  isOnline: boolean;
  hasManySectors: boolean;
  sectorStore: SectorsStore;
  validationStore: ValidationStore;
}

export const formStore = atom<FormStore>({
  key: "formStore",
  default: {
    sectorStore: {
      sectors: [{ id: createId(), name: "Geral" }],
      lots: [{ id: createId(), name: "1º Lote" }],
      ticketTypes: [
        { id: createId(), name: "Inteira", discount: 0 },
        { id: createId(), name: "Meia", discount: 50 },
      ],
      sectorTickets: [] as SectorTicket[],
      sectorLots: [] as SectorLot[],
      sectorLotTickets: [] as SectorLotTicket[],
    },
    sponsors: [],
    sessionDays: [],
    hasNewCategory: false,
    isOnline: false,
    hasManySectors: false,
    validationStore: {
      basicInfo: false,
      description: false,
      sectors: false,
      pricesAndAmount: false,
    },
  },
});

export const sectorsSelector = selector({
  key: "sectorStoreSelector",
  get: ({ get }) => {
    return get(formStore).sectorStore;
  },
  set: ({ set, get }, newValue) => {
    const state = get(formStore);
    set(formStore, { ...state, sectorStore: newValue });
  },
});

export const validationSelector = selector({
  key: "validationStoreSelector",
  get: ({ get }) => get(formStore).validationStore,
  set: ({ set, get }, newValue) => {
    const state = get(formStore);
    set(formStore, { ...state, validationStore: newValue });
  },
});

export const sessionDaysSelector = selector({
  key: "sessionDaysStoreSelector",
  get: ({ get }) => get(formStore).sessionDays,
  set: ({ get, set }, newValue) => {
    const state = get(formStore);
    set(formStore, {
      ...state,
      sessionDays: newValue,
    });
  },
});
