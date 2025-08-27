import * as yup from "yup";

const advancedSettingsSchema = yup.object().shape({
  binValidation: yup.boolean(),
  bin_codes: yup
    .mixed()
    .transform((value) => {
      if (typeof value === "string") {
        return value
          .split(/[,\n]/)
          .map((code) => code.trim())
          .filter(Boolean);
      }
      return value;
    })
    .when(["binValidation"], {
      is: (binValidation: boolean) => binValidation === true,
      then: yup
        .array()
        .of(
          yup
            .string()
            .matches(/^[0-9]{6,7}$/, "bin-digits")
            .required()
        )
        .min(1)
        .required(),
      otherwise: yup.array().of(yup.string()).nullable(),
    }),
});

export default advancedSettingsSchema;
