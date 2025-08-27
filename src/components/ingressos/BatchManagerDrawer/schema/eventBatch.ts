import * as Yup from "yup";

export const getEventBatchFormSchema = (previousLoteData?: {
  total_sold: number;
}) =>
  Yup.object().shape({
    name: Yup.string().min(1, "errors.nameMin").required("errors.lotName"),
    quantityByBatch: Yup.number()
      .typeError("errors.typeError")
      .min(
        previousLoteData?.total_sold || 1,
        previousLoteData?.total_sold
          ? "errors.minQuantityLot"
          : "errors.positive"
      )
      .required("errors.quantity"),
    batchClosure: Yup.date(),
    minQuantity: Yup.mixed()
      .transform((value) => {
        return Number.isNaN(value) ? "" : value;
      })
      .nullable()
      .test("is-positive", "errors.positive", function (value) {
        if (value === null || value === undefined || value === "") return true;
        return Number(value) > 0;
      }),
    maxQuantity: Yup.mixed()
      .transform((value) => {
        return Number.isNaN(value) ? "" : value;
      })
      .nullable()
      .test("is-positive", "errors.positive", function (value) {
        if (value === null || value === undefined || value === "") return true;
        return Number(value) > 0;
      })
      .when(["minQuantity", "quantityByBatch"], {
        is: (minQuantity: number, quantityByBatch: number) =>
          minQuantity !== undefined || quantityByBatch !== undefined,
        then: Yup.mixed().test(
          "greater-than-min-or-batch",
          "errors.greaterThanMinOrBatch",
          function (value) {
            if (value === null || value === undefined || value === "")
              return true;

            const { minQuantity, quantityByBatch } = this.parent;
            if (minQuantity !== undefined && value < minQuantity) {
              return false;
            }
            if (quantityByBatch !== undefined && value > quantityByBatch) {
              return false;
            }
            return true;
          }
        ),
      }),
    salesChannels: Yup.array()
      .min(1, "errors.salesChannels")
      .of(Yup.object().shape({ label: Yup.string(), value: Yup.number() }))
      .required("errors.salesChannels"),
    hasDocLimit: Yup.boolean(),
    docLimit: Yup.number().when("hasDocLimit", {
      is: true,
      then: (schema) =>
        schema.required("errors.docLimit").positive("errors.positive"),
      otherwise: (schema) => schema.notRequired(),
    }),
  });
