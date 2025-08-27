import * as yup from "yup";
import { MAX_PERCENTUAL_PROCESSING_FEE } from ".";
import { TFunction } from "i18next";

const createFormSchema = (
  t: TFunction<"components", "advanced">,
  taxes: { _fintxprocessamento: { type: string } }
) =>
  yup.object({
    _fintxadmon: yup
      .string()
      .required(t("validation-errors.fintxadmon-required")),
    _fintxmincompra: yup
      .string()
      .trim()
      .required(t("validation-errors.fintxmincompra-required")),
    _fintipoCredito: yup
      .string()
      .trim()
      .required(t("validation-errors.fintipoCredito-required")),
    _cusAntecipacao: yup
      .string()
      .trim()
      .required(t("validation-errors.cusAntecipacao-required")),
    _fincustimpProd: yup
      .string()
      .trim()
      .required(t("validation-errors.fincustimpProd-required")),
    _fincustimpCanc: yup
      .string()
      .trim()
      .required(t("validation-errors.fincustimpCanc-required")),
    _cusunitarioposavulso: yup
      .string()
      .trim()
      .required(t("validation-errors.cusunitarioposavulso-required")),
    _custmensalposavulso: yup
      .string()
      .trim()
      .required(t("validation-errors.custmensalposavulso-required")),
    _custunitariobalde: yup
      .string()
      .trim()
      .required(t("validation-errors.custunitariobalde-required")),
    _custunitariomochilas: yup
      .string()
      .trim()
      .required(t("validation-errors.custunitariomochilas-required")),
    _fincustoDebito: yup
      .string()
      .trim()
      .required(t("validation-errors.fincustoDebito-required")),
    _fincustoCredito: yup
      .string()
      .trim()
      .required(t("validation-errors.fincustoCredito-required")),
    _custxpix: yup
      .string()
      .trim()
      .required(t("validation-errors.custxpix-required")),
    _finrecebimentocredito: yup
      .string()
      .trim()
      .required(t("validation-errors.finrecebimentocredito-required")),
    _fincustoAntec: yup
      .string()
      .trim()
      .required(t("validation-errors.fincustoAntec-required")),
    _cusdiariatecnico: yup
      .string()
      .trim()
      .required(t("validation-errors.cusdiariatecnico-required")),
    _fintxrebaite: yup
      .string()
      .trim()
      .required(t("validation-errors.fintxrebaite-required")),
    _cusSaque: yup
      .string()
      .trim()
      .required(t("validation-errors.cusSaque-required")),
    _finpossibilidadesaque: yup.boolean().nullable(),
    _finlimitesaque: yup
      .string()
      .trim()
      .required(t("validation-errors.finlimitesaque-required")),
    _fincustimpCort: yup
      .string()
      .trim()
      .required(t("validation-errors.fincustimpCort-required")),
    _finfranquiamensalmaqingresso: yup
      .string()
      .trim()
      .required(t("validation-errors.finfranquiamensalmaqingresso-required")),
    _paymentPlan: yup
      .number()
      .default(1)
      .required(t("validation-errors.paymentPlan-required")),
    _fintxprocessamento: yup
      .string()
      .min(0)
      .test(
        "max",
        t("validation-errors.fintxprocessamento-max", {
          "max-value": MAX_PERCENTUAL_PROCESSING_FEE,
        }),
        (val) => {
          return (
            Number(val) <= MAX_PERCENTUAL_PROCESSING_FEE &&
            taxes._fintxprocessamento?.type === "percentual"
          );
        }
      )
      .required(t("validation-errors.fintxprocessamento-required")),
    cashwithdrawal: yup.boolean().nullable(),
  });

export default createFormSchema;
