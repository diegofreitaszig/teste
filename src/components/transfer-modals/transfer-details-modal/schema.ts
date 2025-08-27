import * as yup from "yup";

export const updateTransferSchema = yup.object({
  status: yup.string().oneOf(["approve", "refuse"]).nullable(),
  receipt: yup
    .string()
    .when("status", (status, field) =>
      status === "approve"
        ? field.required("transfers:validation.receipt")
        : field.nullable()
    ),
  destiny: yup
    .string()
    .oneOf(["organizer", "third party"])
    .required("transfers:validation.destiny"),
  refuse_reason: yup
    .string()
    .trim()
    .when("status", (status, field) =>
      status === "refuse"
        ? field.required("transfers:validation.refuse_reason")
        : field.nullable()
    ),
  last_updated_status: yup
    .date()
    .default(new Date())
    .typeError("transfers:validation.last_updated_status")
    .required("transfers:validation.last_updated_status"),
  origin: yup
    .string()
    .required("transfers:validation.origin")
    .oneOf(["ticket", "a&b"]),
  category: yup
    .string()
    .required("transfers:validation.category")
    .oneOf(["advance", "transfer"]),
  finality: yup
    .string()
    .required("transfers:validation.finality")
    .oneOf([
      "artist",
      "air",
      "food",
      "marketing",
      "bar",
      "structure",
      "operation",
      "online_anticipation",
      "pos_anticipation",
    ]),
});
