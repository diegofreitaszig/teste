import { isBefore } from "date-fns";
import { IdType } from "pages/common-area/events/event-create/types";
import { z } from "zod";

export const secondStepSchema = z.object({
  sectors: z
    .array(z.object({ id: z.string(), name: z.string() }))
    .min(1, "Crie pelo menos um setor!"),
  lots: z
    .array(z.object({ id: z.string(), name: z.string().min(1) }))
    .min(1, "Crie pelo menos um lote!"),
  ticketTypes: z
    .array(
      z.object({
        id: z.string(),
        name: z.string().min(1, {
          message: "ticketNameRequired",
        }),
        discount: z.coerce.number().min(0).max(100),
      })
    )
    .min(1, "Crie pelo menos um tipo de ingresso!")
    .refine(
      (items) => {
        return items.every((item, i) => {
          if (i === 0) return true;
          return item.discount >= 0;
        });
      },
      {
        message: "discountRequired",
      }
    ),
});

const baseSchema = z.object({
  event_name: z.string({ required_error: "required" }).min(1, "minEventName"),
  slug: z.string({ required_error: "required" }).min(1, "minSlug"),
  description: z.string().optional(),
  organization: z.object(
    {
      label: z.string().optional(),
      value: z.object({
        id: z.coerce.number().optional(),
      }),
    },
    { required_error: "requiredOrganization" }
  ),
  age_range: z.string({ required_error: "required" }).min(1, "minAgeRange"),
  currency: z.object(
    {
      id: z.number().optional(),
      label: z.string().optional(),
      value: z.string().optional(),
    },
    { required_error: "requiredCurrency" }
  ),
  is_private: z.boolean(),
  is_online: z.enum(["true", "false"]).transform((value) => value === "true"),
  primary_category: z.object(
    {
      value: z.coerce.number().optional(),
    },
    { required_error: "requiredCategory" }
  ),
  primary_sub_categories: z
    .array(
      z.object({
        value: z.number().optional(),
      }),
      { required_error: "minSubcategories" }
    )
    .min(1, "minSubcategories"),
  communication_channel_type: z.object(
    {
      id: z.number().optional(),
      value: z.string().optional(),
    },
    {
      required_error: "required",
    }
  ),
  communication_channel: z
    .string({ required_error: "required" })
    .min(1, { message: "required" }),
});

export const getBasicInfoSchema = (
  hasNewCategory: boolean,
  isOnline: boolean
) => {
  let schema = baseSchema;
  if (hasNewCategory) {
    schema = schema.extend({
      secondary_category: z.object(
        {
          value: z.number().optional(),
        },
        { required_error: "requiredCategory" }
      ),
      secondary_sub_categories: z
        .array(
          z.object({
            value: z.number().optional(),
          }),
          { required_error: "minSubcategories" }
        )
        .min(1, "minSubcategories"),
    });
  }
  if (isOnline) {
    schema = schema.extend({
      link_other: z
        .string({ required_error: "required" })
        .min(1, "required")
        .url({ message: "invalidUrl" }),
    });
  } else {
    schema = schema.extend({
      address: z
        .object({
          zip_code: z
            .string({ required_error: "required" })
            .min(8, "minZipCode"),
          street: z
            .string({ required_error: "required" })
            .min(1, "minAddressValue"),
          number: z.string({ required_error: "required" }).optional(),
          neighborhood: z
            .string({ required_error: "required" })
            .min(1, "minAddressValue"),
          city: z
            .string({ required_error: "required" })
            .min(1, "minAddressValue"),
          state: z
            .string({ required_error: "required" })
            .min(1, "minAddressValue"),
          name: z.string().optional(),
          complement: z.string().optional(),
        })
        .refine(
          (data) => {
            if (data.name) {
              return data.name.length >= 3;
            }
            return true;
          },
          { message: "minAddressName", path: ["name"] }
        ),
    });
  }
  return schema
    .refine(
      (data) => {
        if (data.communication_channel_type.value === "email") {
          return z.string().email().safeParse(data.communication_channel)
            .success;
        } else {
          return true;
        }
      },
      { message: "email", path: ["communication_channel"] }
    )
    .refine(
      (data) => {
        if (data.communication_channel_type.value === "social_media") {
          return z.string().url().safeParse(data.communication_channel).success;
        } else {
          return true;
        }
      },
      { message: "invalidUrl", path: ["communication_channel"] }
    );
};

export type PriceAmountFields = {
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

export const priceAmountSchema = z.object({
  ticket_nomenclature: z.object({
    value: z.string(),
    label: z.string(),
  }),
  absorb_fee: z.boolean(),
  sectors: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      lots: z.array(
        z.object({
          id: z.string(),
          name: z.string(),
          price: z
            .string()
            .refine(
              (val) => {
                const onlyNumber = val.replace(/[^0-9]/g, "");

                return Number(onlyNumber) >= 0;
              },
              { message: "negativeValue" }
            )
            .optional(),
          amount: z.coerce.number().min(0, "negativeValue").optional(),
          expiration: z.date({ required_error: "required" }).optional(),
          ticketTypes: z.array(z.any()).optional(),
        })
      ),
    })
  ),
});

export const sessionsSchema = z
  .object({
    timezone: z.object({
      id: z.number().optional(),
      label: z.string().optional(),
      value: z.string().optional(),
    }),
    has_sessions: z.boolean(),
    start_date: z.date({ required_error: "required" }),
    end_date: z.date({ required_error: "required" }),
    end_sales_amount: z.object(
      {
        value: z.coerce.number().optional(),
        label: z.coerce.number().optional(),
      },
      { required_error: "required", invalid_type_error: "required" }
    ),
  })
  .refine(
    (data) => {
      return isBefore(data.start_date, data.end_date);
    },
    {
      message: "endDateBeforeStartDate",
      path: ["end_date"],
    }
  );

export const getSchema = (hasNewCategory: boolean, isOnline: boolean) => {
  const schema = z.object({
    basic_info: getBasicInfoSchema(hasNewCategory, isOnline),
    price_amount: priceAmountSchema,
    dates: sessionsSchema,
  });
  return schema;
};
