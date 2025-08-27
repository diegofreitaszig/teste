import * as Yup from "yup";

export const ticketFormSchema = Yup.array()
  .min(1)
  .of(
    Yup.object().shape({
      name: Yup.string().min(3, "errors.nameMin").required("errors.name"),
      amount: Yup.mixed()
        .required("errors.quantity")
        .transform((value) => (Number.isNaN(value) ? "" : value))
        .test("is-positive", "errors.positive", function (value) {
          if (value === null || value === undefined || value === "")
            return true;
          return Number(value) > 0;
        })
        .test(
          "amount-less-than-batch",
          "errors.ticketAmount",
          function (value) {
            const { eventBatch } = (this.options as any).from.find(
              (schema: any) => schema.value.eventBatch
            ).value;
            const { quantityByBatch } = eventBatch || {};
            return value <= parseInt(quantityByBatch, 10);
          }
        ),
      price: Yup.mixed()
        .required("errors.price")
        .transform((value) => {
          return Number.isNaN(value) ? "" : value;
        })
        .test("price-validation", "errors.price", (value) => {
          if (value === null || value === undefined || value === "")
            return false;

          const numberValue = value ? value.replace(/\D/g, "") : "";
          return Number(numberValue) >= 0;
        }),
    })
  );
