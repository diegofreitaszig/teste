import { IResponseCreateEvent } from "pages/common-area/events/event-create/entities";
import { FormStore } from "pages/common-area/events/event-create/store";
import {
  SectorsStore,
  ValidationStore,
} from "pages/common-area/events/event-create/store";
import { UseFormReturn } from "react-hook-form";
import { SetterOrUpdater } from "recoil";

export type IdType = number | string;

export interface Sponsor {
  name: string;
  url: string;
  category: string;
  logo_url: string;
}

export interface Address {
  zip_code: string;
  street: string;
  number: string;
  neighborhood: string;
  city: string;
  state: string;
  name: string;
  complement: string;
  address: string;
}

export type BasicInfoStore = {
  accept_terms: boolean;
  event_name: string;
  slug: string;
  description: string;
  organization_id: number;
  age_range: number;
  currency: string;
  is_private: boolean;
  primary_category: number;
  primary_sub_categories: number[];
  secondary_category?: number;
  secondary_sub_categories?: number[];
  communication_channel_type: string;
  communication_channel: string;
  address?: Address;
  link_other?: string;
  is_online: boolean;
  sponsors: Sponsor[];
};

export interface FormFields {
  basic_info: {
    event_name: string;
    slug: string;
    description?: string;
    organization: Organization;
    age_range: number;
    currency: Currency;
    is_private: boolean;
    primary_category: PrimaryCategory;
    primary_sub_categories: PrimarySubCategory[];
    secondary_category?: PrimaryCategory;
    secondary_sub_categories?: PrimarySubCategory[];
    communication_channel_type: CommunicationChannelType;
    communication_channel: string;
    address?: Address;
    is_online: boolean;
    link_other?: string;
  };
  price_amount: {
    ticket_nomenclature: {
      value: string;
      label: string;
    };
    absorb_fee: boolean;
    sectors: {
      name: string;
      id: IdType;
      lots: {
        name: string;
        id: IdType;
        price: string;
        amount: number;
        expiration: Date;
        sales_channel: string;
      }[];
    }[];
  };
  dates: {
    start_date: Date;
    end_date: Date;
    end_sales_amount: {
      value: number;
      label: number;
    };
    timezone: Timezone;
    has_sessions: boolean;
  };
}

export interface BasicFields {
  accept_terms: boolean;
  event_name: string;
  slug: string;
  description: string;
  timezone: Timezone;
  organization: Organization;
  age_range: number;
  currency: Currency;
  is_private: boolean;
  primary_category: PrimaryCategory;
  primary_sub_categories: PrimarySubCategory[];
  secondary_category?: PrimaryCategory;
  secondary_sub_categories?: PrimarySubCategory[];
  communication_channel_type: CommunicationChannelType;
  communication_channel: string;
  address: Address;
  is_online: boolean;
  link_other?: string;
  images: ImagesStore;
}

export interface Timezone {
  id: number;
  label: string;
  value: string;
}

export interface Organization {
  label: string;
  value: Value;
}

export interface Value {
  id: string;
}

export interface Currency {
  id: number;
  label: string;
  value: string;
}

export interface PrimaryCategory {
  value: string;
}

export interface PrimarySubCategory {
  value: number;
}

export interface CommunicationChannelType {
  id: number;
  value: string;
}

export interface Address {
  zip_code: string;
  street: string;
  number: string;
  neighborhood: string;
  city: string;
  state: string;
  name: string;
  complement: string;
}

export interface SessionsFields {
  start_date: Date;
  start_hour: Date;
  end_date: Date;
  end_hour: Date;
  end_sales_amount: {
    value: number;
    label: number;
  };
  timezone: Timezone;
  has_sessions: boolean;
}

export type SessionDay = {
  id: IdType;
  date: Date;
  title: string;
  sessions: EventSession[];
};

export type EventSession = {
  id: IdType;
  dayId: IdType;
  startDate: Date;
  endDate: Date;
  amount: number;
  sectors: {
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
        refId: IdType;
        amount: number;
        discount: number;
      }[];
    }[];
  }[];
};

export type NavigationTab =
  | "basicInfo"
  | "sectors"
  | "pricesAndAmount"
  | "salesSettings"
  | "daysAndSessions"
  | "publishedEvent"
  | "description";

export type ImagesStore = {
  thumb: {
    file: string | ArrayBuffer;
    previewUrl: string;
  };
  banner: {
    file: string | ArrayBuffer;
    previewUrl: string;
  };
};

export type EventCreateContextType = {
  tab: NavigationTab;
  navigate: (tab: NavigationTab) => void;
  validationStore: ValidationStore;
  setValidationStore: SetterOrUpdater<ValidationStore>;
  sectorsStore: SectorsStore;
  setSectorsStore: SetterOrUpdater<SectorsStore>;
  sessionDays: SessionDay[];
  setSessionDays: SetterOrUpdater<SessionDay[]>;
  createdEvent: IResponseCreateEvent;
  setCreatedEvent: React.Dispatch<React.SetStateAction<IResponseCreateEvent>>;
  defaultSessionTickets: EventSession[];
  useForm: UseFormReturn<FormFields>;
  formState: FormStore;
  setFormState: SetterOrUpdater<FormStore>;
  handler: (e?: React.BaseSyntheticEvent) => Promise<void>;
  isLoading: boolean;
  setIsLoading: React.Dispatch<React.SetStateAction<boolean>>;
  formError: string
};