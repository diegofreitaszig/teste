import { createId } from "@paralleldrive/cuid2";
import {
  BasicFields,
  BasicInfoStore,
  IdType,
  Sponsor,
} from "pages/common-area/events/event-create/types";
import {
  SectorLot,
  SectorLotTicket,
  SectorsStore,
  SectorTicket,
} from "./store";

type HelperParam = Omit<SectorsStore, "sectorLots" | "sectorTickets"> & {
  oldData: {
    sectorLots: SectorLot[];
    sectorTickets: SectorTicket[];
  };
};

const initialLote = (lot: { id: IdType; name: string }) => ({
  ...lot,
  price: "0",
  amount: 0,
  expiration: undefined,
  sales_channel: "events:createEvent.all",
});

const getTicketPrice = (price: string, discount: number): number => {
  if (typeof price !== "string") {
    price = String(price);
  }
  if (typeof discount !== "number" || discount < 0 || discount > 100) {
    discount = Number(discount);
  }
  const cleanPrice = price.replace(/\./g, "").replace(",", ".");
  const value = Number(cleanPrice);
  if (isNaN(value)) {
    throw new Error(`invalid price: ${price}`);
  }
  const discounted = value * (1 - discount / 100);
  return Math.round(discounted * 100) / 100;
};

export const sectorLotTicketsHelper = (
  data: HelperParam
): {
  sectorTickets: SectorTicket[];
  sectorLots: SectorLot[];
  sectorLotTickets: SectorLotTicket[];
} => {
  const oldSectorTickets = data.oldData?.sectorTickets || [];
  const oldSectorLots = data.oldData?.sectorLots || [];
  const sectorLots = data.sectors.map((sec) => {
    const oldSec = oldSectorLots.find((old) => old.id === sec.id);
    if (oldSec) {
      return {
        ...oldSec,
        lots: data.lots.map((lot) => {
          const oldLot = oldSec.lots.find((oldLot) => oldLot.id === lot.id);
          if (oldLot) {
            return { ...oldLot, amount: Number(oldLot.amount) };
          } else {
            return initialLote(lot);
          }
        }),
      };
    }
    return {
      ...sec,
      lots: data.lots.map((lot) => initialLote(lot)),
    };
  });

  const sectorTickets = data.sectors.map((sec) => {
    const oldSec = oldSectorTickets.find((old) => old.id === sec.id);
    if (oldSec) {
      return {
        ...oldSec,
        tickets: data.ticketTypes.map((type) => {
          const oldType = oldSec.tickets.find(
            (oldType) => oldType.id === type.id
          );
          if (oldType) {
            return {
              ...oldType,
              name: type.name,
              discount: type.discount,
            };
          } else {
            return {
              ...type,
              isActive: true,
              refId: createId(),
              amount: 0,
            };
          }
        }),
      };
    }

    return {
      ...sec,
      tickets: data.ticketTypes.map((type) => ({
        ...type,
        isActive: true,
        refId: createId(),
        amount: 0,
        discount: type.discount,
      })),
    };
  });
  const sectorLotTickets = sectorLots.map((sectorLot) => {
    const sectorActiveTickets =
      sectorTickets
        .find((sec) => sec.id === sectorLot.id)
        .tickets.filter((t) => t.isActive) ?? ([] as SectorTicket["tickets"]);

    const oldLots =
      data.sectorLotTickets?.find((oldSec) => oldSec.id === sectorLot.id)
        ?.lots ?? [];

    return {
      id: sectorLot.id,
      name: sectorLot.name,
      lots: sectorLot.lots.map((lot) => {
        const oldTickets =
          oldLots.find((oldLot) => oldLot.id === lot.id)?.ticketTypes ?? [];

        return {
          id: lot.id,
          name: lot.name,
          amount: lot.amount,
          ticketTypes: data.ticketTypes
            .map((ticketType) => {
              const ticketExists = oldTickets.find(
                (tt) => tt.id === ticketType.id
              );

              return {
                refId: ticketExists?.refId ?? createId(),
                id: ticketType.id,
                name: ticketType.name,
                price: getTicketPrice(lot.price, ticketType.discount).toFixed(
                  2
                ),
                isSelected: false,
                amount: lot.amount,
                discount: ticketType.discount,
              };
            })
            .filter((tt) => {
              return sectorActiveTickets.some((sectorTicket) => {
                return tt.id === sectorTicket.id;
              });
            }),
        };
      }),
    };
  });
  return { sectorLots, sectorTickets, sectorLotTickets };
};

export const basicInfoMapper = (
  values: BasicFields & { sponsors: Sponsor[] }
): BasicInfoStore => {
  const {
    organization,
    primary_category,
    primary_sub_categories,
    secondary_category,
    secondary_sub_categories,
    communication_channel_type,
    currency,
    ...rest
  } = values;
  return {
    ...rest,
    organization_id: Number(organization.value.id),
    currency: currency.value,
    primary_category: Number(primary_category.value),
    primary_sub_categories: primary_sub_categories.map((cat) => cat.value),
    secondary_category: secondary_category
      ? Number(secondary_category.value)
      : undefined,
    secondary_sub_categories: secondary_sub_categories
      ? secondary_sub_categories.map((cat) => cat.value)
      : undefined,
    communication_channel_type: communication_channel_type.value,
  };
};
