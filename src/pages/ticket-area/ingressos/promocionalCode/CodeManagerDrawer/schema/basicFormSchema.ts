import * as yup from "yup";

const basicFormSchema = (hasSessions: boolean) =>
  yup.object({
    code: yup.string().required().min(2),
    discount_type: yup.string().required(),
    discount_value: yup
      .string()
      .required()
      .test("discount-range", function (value) {
        const { discount_type } = this.parent;
        if (!value) return true;

        const numValue = parseFloat(value);
        if (isNaN(numValue)) return false;

        if (discount_type === "%") {
          return numValue >= 0 && numValue <= 100;
        } else {
          return numValue >= 0;
        }
      }),
    start_date: yup.date().required(),
    end_date: yup.date().required().min(yup.ref("start_date")),
    amount: yup.mixed().when("unlimited", {
      is: false,
      then: yup.number().min(1).integer().required(),
      otherwise: yup.string().nullable(),
    }),
    unlimited: yup.boolean(),
    types: yup
      .array()
      .of(yup.object().shape({ label: yup.string(), value: yup.number() }))
      .when("discountTickets", {
        is: "specific",
        then: yup.array().min(1),
        otherwise: yup.array().nullable(),
      }),
    discountTickets: yup.string().required().oneOf(["specific", "all"]),

    ...(hasSessions
      ? {
          applyDiscountToAllSessions: yup
            .string()
            .required()
            .oneOf(["specific", "all"]),
          applyDiscountToSession: yup
            .array()
            .of(yup.number())
            .when("applyDiscountToAllSessions", {
              is: "specific",
              then: yup.array().min(1),
              otherwise: yup.array().nullable(),
            }),
        }
      : {}),
  });

export default basicFormSchema;
