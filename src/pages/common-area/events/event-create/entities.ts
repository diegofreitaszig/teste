import { add } from "date-fns";
import { FormStore } from "pages/common-area/events/event-create/store";
import {
  FormFields,
  IdType,
} from "pages/common-area/events/event-create/types";
import { toast } from "react-toastify";
import api from "services/api";
import New_api from "services/NewApi";
import { objectToCamel } from "ts-case-convert";

export type IResponseCreateEvent = {
  id: IdType;
  name: string;
  slug: string;
  type: string;
  tags: string | null;
  description: string;
  startDate: Date;
  endDate: Date;
  status: boolean;
  banner: string | null;
  thumb: string | null;
  linkOther: string | null;
  linkFunz: string | null;
  isPublic: boolean;
  hasSessions: boolean;
  hasTickets: boolean;
  isEstablishment: boolean;
  ageRange: number;
  isOnline: boolean;
  salesLimit: Date;
  ticketNomenclature: string;
  abEnableTips: number;
  abInterestRate: number;
  eventStatus: "adiado" | "ativo" | "cancelado" | "encerrado" | "offline";
  siteCartLoadsAutomatically: boolean;
  userId: IdType;
  taxes: string;
  organizationId: number | null;
  cartRecoveryMinutes: number;
  seatsIntegrationId: string | null;
  seatsIntegrationChartId: string | null;
  seatsIntegrationThumbnail: string | null;
  gAnalyticsCode: string | null;
  gIdAds: string | null;
  gConversionSnippetAds: string | null;
  communicationChannelType: string | null;
  communicationChannel: string | null;
  groupTicketsIntoSector: boolean;
  maxOnlineInstallments: number;
  hoursToEnableThreeds: number;
  maxSensibleMethodsAttempts: number;
  fraudRiskLevel: string;
  antifraudType: string;
  fbDomainVerificationCode: string | null;
  fbPixelId: string | null;
  automaticallyTurnsLots: boolean;
  currency: "BRL" | "USD" | "EUR" | null;
  timezone: string | null;
  abMaxInstallments: number | null;
  maxOnlineOrderTickets: number | null;
  maxPosOrderTickets: number | null;
  expirationMinutes: number | null;
  forceThreeds: boolean;
  paymentsPlanId: number | null;
  groupTicketsIntoSectors: boolean;
  enableAttendeesCheckoutAutofill: boolean;
  enable_digital_card: boolean;
  yunoAcquirerId: string | null | undefined;
  createdAt: Date;
  updatedAt: Date;
};

export class EventBuilder {
  props: EventBuilder.ContructorParams;
  constructor(params: EventBuilder.ContructorParams) {
    this.props = params;
  }

  private formatAddress(
    address: EventBuilder.ContructorParams["fieldValues"]["basic_info"]["address"]
  ): string {
    if (!address) return "";
    return `${address.street}, ${address.number}, ${address.neighborhood}, ${address.city}, ${address.state} - ${address.zip_code}`;
  }

  async publish() {
    try {
      const response = await New_api.post<IResponseCreateEvent>(
        "events",
        this.toJSON()
      );
      return response.data;
    } catch (e) {
      toast.error("Ops! Algo deu errado. Tente novamente mais tarde.");
      console.log("error publishing:", e);
      return undefined;
    }
  }

  toJSON(): EventBuilder.ToJson {
    const {
      controlledFormValues: {
        sectorStore: sectorLotTypes,
        sessionDays,
        sponsors,
      },
      fieldValues,
    } = this.props;
    const { basic_info, dates, price_amount } = fieldValues;

    const categories = [
      {
        id: Number(basic_info.primary_category.value),
        subCategories: basic_info.primary_sub_categories.map(
          (sub) => sub.value
        ),
      },
    ];
    if (!!basic_info.secondary_category) {
      categories.push({
        id: Number(basic_info.secondary_category.value),
        subCategories: basic_info.secondary_sub_categories.map(
          (sub) => sub.value
        ),
      });
    }

    return {
      event: {
        ageRange: basic_info.age_range,
        communicationChannel: basic_info.communication_channel,
        communicationChannelType: basic_info.communication_channel_type.value,
        currency: basic_info.currency.value,
        description: basic_info.description,
        endDate: dates.end_date,
        startDate: dates.start_date,
        salesLimit: add(dates.start_date, {
          minutes: dates.end_sales_amount.value,
        }),
        isOnline: basic_info.is_online,
        isPublic: !basic_info.is_private,
        linkOther: basic_info?.link_other,
        name: basic_info.event_name,
        organizationId: Number(basic_info.organization.value.id),
        ticketNomenclature: price_amount.ticket_nomenclature.value,
        taxes: price_amount.absorb_fee ? "Absorver" : "Repassar",
        slug: basic_info.slug,
        timezone: dates.timezone.value,
        verticalBanner: this.props.images?.verticalBanner,
        hasSessions: dates.has_sessions,
      },
      address: basic_info.address
        ? objectToCamel({
            ...basic_info.address,
            formatted_address: this.formatAddress(basic_info.address),
          })
        : undefined,
      categories,
      sectors: sectorLotTypes.sectors.map((sec) => ({
        name: sec.name,
        referenceId: sec.id,
      })),
      lots: sectorLotTypes.sectorLots
        .flatMap((sec) => sec.lots)
        .map((lot) => ({
          expiration: lot.expiration,
          name: lot.name,
          referenceId: lot.id,
        })),
      sponsors: sponsors.map((sp) => ({
        category: sp.category,
        logoUrl: sp.logo_url,
        name: sp.name,
        url: sp.url,
      })),
      sectorLot: sectorLotTypes.sectorLots.map((sectorLot) => {
        const sectorTickets = sectorLotTypes.sectorTickets.find(
          (s) => s.id === sectorLot.id
        );
        return {
          name: sectorLot.name,
          referenceId: sectorLot.id,
          lots: sectorLot.lots.map((lot) => ({
            referenceId: lot.id,
            name: lot.name,
            qty: lot.amount,
            price: lot.price.replace(/[^0-9]/g, ""),
            expiration: lot.expiration,
            ticketTypes: sectorTickets.tickets
              .filter((tt) => tt.isActive)
              .map((tt) => {
                const lotTickets = sectorLotTypes.sectorLotTickets?.find(
                  (sector) => sector.id === sectorLot.id
                )?.lots;
                const tickets = lotTickets?.find((l) => l.id === lot.id)
                  ?.ticketTypes;
                const refId = tickets.find(
                  (ticketType) => tt.id === ticketType.id
                )?.refId;
                return {
                  referenceId: refId,
                  name: tt.name,
                  discount: tt.discount,
                  qty: lot.amount,
                };
              }),
          })),
        };
      }),
      sessions:
        dates.has_sessions && sessionDays.length > 0
          ? sessionDays
              .flatMap((day) => day.sessions)
              .map((session) => ({
                endDate: session.endDate,
                startDate: session.startDate,
                endSalesDate: add(session.startDate, {
                  minutes: dates.end_sales_amount.value,
                }),
                ticketTypes: session.sectors.flatMap((sec) =>
                  sec.lots
                    .flatMap((lot) => {
                      return lot.ticketTypes.filter((tt) => tt.isSelected);
                    })
                    .map((tt) => tt.refId)
                ),
              }))
          : [],
    };
  }
}

// eslint-disable-next-line
export namespace EventBuilder {
  export type ContructorParams = {
    fieldValues: FormFields;
    controlledFormValues: FormStore;
    images?: {
      verticalBanner?: string;
    };
  };

  export type ToJson = {
    event: Event;
    categories: Category[];
    sectors: Sector[];
    lots: Lot[];
    address?: Address;
    sectorLot: SectorLot[];
    sponsors: Sponsor[];
    sessions: Session[];
  };

  export type Session = {
    startDate: Date;
    endDate: Date;
    ticketTypes: IdType[];
  };
  export type Event = {
    organizationId: IdType;
    ageRange: number;
    name: string;
    description?: string;
    verticalBanner?: string;
    taxes: string;
    isPublic: boolean;
    isOnline: boolean;
    slug: string;
    ticketNomenclature: string;
    linkOther: string;
    communicationChannelType: string;
    communicationChannel: string;
    currency: string;
    timezone: string;
    endDate: Date;
    startDate: Date;
    salesLimit: Date;
    hasSessions: boolean;
  };
  export type Address = {
    name: string;
    street: string;
    neighborhood: string;
    number: string;
    city: string;
    state: string;
    zipCode: string;
    complement: string;
    formattedAddress: string;
  };

  export type Lot = {
    referenceId: IdType;
    name: string;
    expiration: Date;
  };

  export type TicketType = {
    referenceId: IdType;
    name: string;
    discount: number;
    qty: number;
  };

  export type SectorLot = {
    referenceId: IdType;
    name: string;
    lots: (Lot & {
      name: string;
      qty: number;
      price: string;
      ticketTypes: TicketType[];
    })[];
  };

  export type Sponsor = {
    name: string;
    url: string;
    category: string;
    logoUrl: string;
  };
  export type Sector = {
    referenceId: IdType;
    name: string;
  };
  export type Category = {
    id: IdType;
    subCategories: number[];
  };
}

export class EventBuilderHelper {
  static async uploadImage(image: {
    file: string | ArrayBuffer;
    previewUrl: string;
  }) {
    try {
      const formData = new FormData();
      const blob = new Blob([image.file]);
      formData.append("image", blob);
      const response = await api.post<{ url: string }>(
        "uploads?local=eventos",
        formData,
        {
          headers: {
            "content-type": "multipart/form-data",
          },
        }
      );
      return response.data?.url;
    } catch (error) {
      toast.error("Algo deu errado ao tentar fazer upload das imagens");
      console.log(error);
      return undefined;
    }
  }

  static async getBuilder(values: FormFields, controlledForm: FormStore) {
    const { verticalBanner } = controlledForm;
    let banner = undefined;
    const hasBanner = verticalBanner?.file && verticalBanner?.previewUrl;
    if (hasBanner) {
      banner = await this.uploadImage(verticalBanner);
    }

    return new EventBuilder({
      fieldValues: values,
      controlledFormValues: controlledForm,
      images: {
        verticalBanner: banner,
      },
    });
  }
}
