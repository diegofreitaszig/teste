import { add } from "date-fns";
import { slugify } from "mask";

const startDate = new Date();
const endDate = add(startDate, { days: 5 });
const salesEndDate = add(startDate, { days: 1 });

const name = `Evento com sessões V2 - ${new Date().getTime()}`;
export const eventData = {
  accept_terms: true,
  event_name: name,
  slug: slugify(name),
  description: "Evento sem descrição",
  timezone: {
    id: 219,
    label: "(GMT-03:00) America/Sao_Paulo",
    value: "America/Sao_Paulo",
  },
  organization: {
    label: "1341 organizaçao teste hotfix 2",
    value: {
      id: "480",
    },
  },
  age_range: "18",
  currency: {
    id: 0,
    label: "Real (R$)",
    value: "BRL",
  },
  is_private: false,
  primary_category: {
    value: "1",
  },
  primary_sub_categories: [
    {
      value: 42,
    },
    {
      value: 43,
    },
  ],
  start_date: startDate,
  start_hour: startDate,
  end_date: endDate,
  end_hour: endDate,
  sales_end_date: salesEndDate,
  sales_end_hour: salesEndDate,
  communication_channel_type: {
    id: 1,
    value: "email",
  },
  communication_channel: "mail@mai.com",
  address: {
    zip_code: "44005605",
    street: "Avenida dos Pássaros",
    number: "10179",
    neighborhood: "Muchila",
    city: "Feira de Santana",
    state: "BA",
    name: "",
    complement: "",
  },
};

export const parsedInitialData = {
  event_name: eventData.event_name,
  organization: eventData.organization,
  description: eventData.description,
  primary_category: eventData.primary_category,
  primary_sub_categories: eventData.primary_sub_categories,
  address: {
    ...eventData.address,
  },
  start_date: new Date(eventData.start_date),
  start_hour: new Date(eventData.start_hour),
  end_date: new Date(eventData.end_date),
  end_hour: new Date(eventData.end_hour),
  sales_end_date: new Date(eventData.sales_end_date),
  sales_end_hour: new Date(eventData.sales_end_hour),
  communication_channel_type: eventData.communication_channel_type,
  communication_channel: eventData.communication_channel,
  accept_terms: eventData.accept_terms,
  slug: eventData.slug,
};

export const exampleDrawerState = {
  id: "pqcqlzscwau3c3xs1gew8uke",
  dayId: "pqcqlzscwau3c3xs1gew8uke",
  startDate: new Date("2025-02-28T17:15:00.000Z"),
  endDate: new Date("2025-03-01T02:59:59.999Z"),
  amount: 0,
  sectors: [
    {
      id: "mlay72ggm2wyscpjuhk4p9fs",
      name: "Geral",
      lots: [
        {
          id: "vojktbnfr8cu3315d81sgymy",
          name: "1º Lote",
          amount: 0,
          ticketTypes: [
            {
              refId: "bzxdnb6obevs892b681g8waz",
              id: "l1wuo451g7qra89kn2lymzg7",
              name: "Inteira",
              price: "0",
              isSelected: false,
              amount: 0,
              discount: 0,
            },
            {
              refId: "rxmvj97jfsj9s10enq2fyoza",
              id: "j6vw7z5j5d05nuaz240cxio2",
              name: "Meia",
              price: "0",
              isSelected: false,
              amount: 0,
              discount: 50,
            },
          ],
        },
      ],
    },
  ],
};
