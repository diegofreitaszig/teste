import { yupResolver } from "@hookform/resolvers/yup";
import PropTypes from "prop-types";
import React, { useEffect, useState } from "react";
import { Col, Form, Row } from "react-bootstrap";
import { useForm } from "react-hook-form";
import styled from "styled-components";
import { useTranslation } from "react-i18next";
import { numberFloatMask } from "mask";

import Card from "components/card";
import CustomButton from "components/custom-button";
import DataTip from "components/data-tip";
import FormField from "components/FormField";
import InputCheckbox from "components/input-checkbox";

import { useLanguageSettings } from "hooks/language-settings";

import { getCurrencySymbol } from "utils";

import Withdrawal from "./sections/withdrawal";
import createFormSchema from "./schema";

import "../style.css";

Advanced.propTypes = {
  readOnly: PropTypes.bool,
  showSubmitButton: PropTypes.bool,
  userIsAdmin: PropTypes.number,
  callBack: PropTypes.func,
  org_id: PropTypes.number,
  callBackEdit: PropTypes.func,
  paymentPlans: PropTypes.array,
  taxes: PropTypes.object,
  defaultPaymentPlan: PropTypes.number,
  isEvent: PropTypes.bool,
  contractNumber: PropTypes.number,
};

export default function Advanced(props) {
  const { currencyInputFormatter } = useLanguageSettings();
  const {
    showSubmitButton,
    readOnly,
    callBack,
    userIsAdmin,
    org_id,
    callBackEdit,
    paymentPlans,
    taxes,
    defaultPaymentPlan,
    children,
    isEvent,
    currency,
    contractNumber,
    unblockedAt,
  } = props;
  const symbol = getCurrencySymbol(currency);

  const { t, i18n } = useTranslation("components", { keyPrefix: "advanced" });

  const [formSchema, setFormSchema] = useState(() =>
    createFormSchema(t, taxes)
  );

  const [
    changeCheck_fintipoCredito,
    setChangeCheck_fintipoCredito,
  ] = useState();
  const [
    changeCheck_finrecebimentocredito,
    setChangeCheck_finrecebcredito,
  ] = useState();

  const {
    register,
    watch,
    setValue,
    handleSubmit,
    setError,
    clearErrors,
    control,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(formSchema),
  });

  const [isReadOnly, setIsReadOnly] = useState(false);

  useEffect(() => {
    setFormSchema(createFormSchema(t, taxes));
    if (contractNumber > 0) {
      setIsReadOnly(true);
    } else {
      setIsReadOnly(false);
    }
    // eslint-disable-next-line
  }, [i18n.language, t, contractNumber, taxes]);

  const checkData_fintipoCredito = watch("_fintipoCredito");
  const checkData_finrecebimentocredito = watch("_finrecebimentocredito");

  const onSubmit = (form) => {
    let taxConvert = { taxes: {} };
    const { _paymentPlan } = form;

    for (const key in taxes) {
      if (Object.hasOwnProperty.call(taxes, key)) {
        const taxContent = taxes[key];
        if (taxContent.type === "percentual") {
          taxConvert = {
            ...taxConvert,
            taxes: {
              ...taxConvert.taxes,
              [key]: {
                ...taxes[key],
                value: Math.round(parseFloat(form[key]).toFixed(2) * 100, 1),
              },
            },
          };
        } else {
          //Removing "R$" from the all the fixed taxes
          taxConvert = {
            ...taxConvert,
            taxes: {
              ...taxConvert.taxes,
              [key]: {
                //conditional not to apply replace unnecessarily
                ...taxes[key],
                value: +String(form[key] || "").replace(/\D/g, ""),
              },
            },
          };
        }

        // parse _finpossibilidadesaque from boolean to number
        if (key === "_finpossibilidadesaque") {
          taxConvert.taxes[key] = {
            ...taxes[key],
            value: form[key] ? 1 : 0,
          };
        }
      }
    }

    if (!org_id) {
      callBack(taxConvert.taxes, _paymentPlan);
    } else {
      callBackEdit(taxConvert.taxes, _paymentPlan, form.cashwithdrawal);
    }
  };

  const userIsNotAdmin = () => {
    return;
  };

  useEffect(() => {
    if (taxes) {
      for (const key in taxes) {
        if (Object.hasOwnProperty.call(taxes, key)) {
          const taxContent = taxes[key];
          if (taxContent.type !== "fixed") {
            setValue(`${key}`, taxContent.value);
          } else {
            setValue(
              `${key}`,
              currencyInputFormatter(taxContent.value, currency)
            );
          }
        }
      }
    }
    if (!Object.keys(taxes).some((tax) => tax === "_fintxprocessamento")) {
      setValue("_fintxprocessamento", 0);
    }
    setValue("_paymentPlan", defaultPaymentPlan || 1);
    // eslint-disable-next-line
  }, [taxes]);

  useEffect(() => {
    setChangeCheck_fintipoCredito(checkData_fintipoCredito);
  }, [checkData_fintipoCredito]);

  useEffect(() => {
    setChangeCheck_finrecebcredito(checkData_finrecebimentocredito);
  }, [checkData_finrecebimentocredito]);

  const verifyPercentualTax = (value) => {
    const parsedValue = numberFloatMask(value);
    if (Number(value) <= MAX_PERCENTUAL_PROCESSING_FEE) {
      if (errors._fintxprocessamento?.message) {
        clearErrors("_fintxprocessamento");
      }
      return parsedValue;
    }
    setError("_fintxprocessamento", {
      message: t("validation-errors.fintxprocessamento-max", {
        "max-value": MAX_PERCENTUAL_PROCESSING_FEE,
      }),
    });
    return parsedValue;
  };

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      {!isEvent && (
        <Row>
          <Col className="header-container">
            <Col>
              <h1 className="header-title">{t("form.header.title")}</h1>
              <p className="header-postitle">{t("form.header.text")}</p>
            </Col>
          </Col>
        </Row>
      )}
      <Card header={t("form.card.header")} className="custom-card-header">
        <TextH2>{t("form.card.section.ticket")}</TextH2>
        <Form.Row>
          <Col md="6">
            <Form.Row>
              <FormField
                controlId="validation_fintxadmon"
                errorMessage={errors._fintxadmon?.message}
                classNameGroup="col-md-6 col-12"
                label={t("form.card.field-label.convenience-fee")}
              >
                <Form.Control
                  {...register("_fintxadmon")}
                  onChange={(e) =>
                    setValue("_fintxadmon", numberFloatMask(e.target.value))
                  }
                  type="text"
                  maxLength={5}
                  name="_fintxadmon"
                  className="form-control"
                  isInvalid={errors._fintxadmon?.message}
                  readOnly={isReadOnly}
                />
              </FormField>
              <FormField
                classNameGroup="col-md-6 col-12"
                label={t("form.card.field-label.minimum-convenience-fee", {
                  symbol,
                })}
                errorMessage={errors._fintxmincompra?.message}
                controlId="validation_fintxmincompra"
              >
                <Form.Control
                  type="text"
                  name="_fintxmincompra"
                  {...register("_fintxmincompra")}
                  onChange={(e) =>
                    setValue(
                      "_fintxmincompra",
                      currencyInputFormatter(e.target.value, currency)
                    )
                  }
                  className="form-control col-12"
                  readOnly={isReadOnly}
                  isInvalid={errors._fintxmincompra?.message}
                />
              </FormField>
            </Form.Row>
            <Form.Row>
              <FormField
                classNameGroup="col-md-6 col-12"
                label={t("form.card.field-label.credit-receiving-form")}
                errorMessage={errors._fintipoCredito?.message}
                controlId="validation_fintipoCredito"
              >
                <Form.Row className="row">
                  <InputCheckbox
                    active={
                      changeCheck_finrecebimentocredito === 32 ||
                      changeCheck_finrecebimentocredito === "D + 32"
                        ? true
                        : null
                    }
                    disabled={!userIsAdmin || contractNumber <= 0}
                    name="D + 32"
                    value="D + 32"
                    onClick={(e) => {
                      if (!userIsAdmin || contractNumber <= 0) {
                        setValue("_finrecebimentocredito", e);
                      } else {
                        userIsNotAdmin();
                      }
                    }}
                    className="col-md-6 mb-1"
                  />
                  <InputCheckbox
                    active={
                      changeCheck_finrecebimentocredito === 2 ||
                      changeCheck_finrecebimentocredito === "D + 2"
                        ? true
                        : null
                    }
                    disabled={!userIsAdmin || contractNumber <= 0}
                    name="D + 2"
                    value="D + 2"
                    onClick={(e) => {
                      if (!userIsAdmin || contractNumber <= 0) {
                        setValue("_finrecebimentocredito", e);
                      } else {
                        userIsNotAdmin();
                      }
                    }}
                    className="col-md-6 mb-1"
                  />
                </Form.Row>
              </FormField>
              <FormField
                classNameGroup="col-md-6 col-12"
                errorMessage={errors._cusAntecipacao?.message}
                label={
                  <>
                    <Form.Row className="row ml-1">
                      {t("form.card.field-label.anticipation-rate")}
                      <DataTip
                        tipContent={t("form.card.tip.ticket-anticipation-rate")}
                      />
                    </Form.Row>
                  </>
                }
                classNameLabel="form-label"
              >
                <Form.Control
                  type="text"
                  name="_cusAntecipacao"
                  {...register("_cusAntecipacao")}
                  maxLength={5}
                  onChange={(e) =>
                    setValue("_cusAntecipacao", numberFloatMask(e.target.value))
                  }
                  ty
                  readOnly={isReadOnly}
                  isInvalid={errors._cusAntecipacao?.message}
                  className="form-control col-12"
                />
              </FormField>
            </Form.Row>
            <Form.Row>
              <FormField
                classNameGroup="col-md-6 col-12"
                label={t("form.card.field-label.print-cost", { symbol })}
                errorMessage={errors._fincustimpProd?.message}
                controlId="validation_fincustimpProd"
              >
                <Form.Control
                  type="text"
                  name="_fincustimpProd"
                  {...register("_fincustimpProd")}
                  onChange={(e) =>
                    setValue(
                      "_fincustimpProd",
                      currencyInputFormatter(e.target.value, currency)
                    )
                  }
                  className="form-control col-12"
                  isInvalid={errors._fincustimpProd?.message}
                  readOnly={isReadOnly}
                />
              </FormField>
              <FormField
                classNameGroup="col-md-6 col-12"
                label={t("form.card.field-label.cancellation-cost", { symbol })}
                errorMessage={errors._fincustimpCanc?.message}
                controlId="validation_fincustimpCanc"
              >
                <Form.Control
                  type="text"
                  name="_fincustimpCanc"
                  className="form-control col-12"
                  {...register("_fincustimpCanc")}
                  onChange={(e) =>
                    setValue(
                      "_fincustimpCanc",
                      currencyInputFormatter(e.target.value, currency)
                    )
                  }
                  isInvalid={errors._fincustimpProd?.message}
                  readOnly={isReadOnly}
                />
              </FormField>
            </Form.Row>
            <Form.Row>
              <FormField
                classNameGroup="col-md-6 col-12"
                label={`${t("form.card.field-label.processingFee")} ${
                  taxes._fintxprocessamento?.type === "percentual"
                    ? "(%)"
                    : `(${symbol})`
                }`}
                errorMessage={errors._fintxprocessamento?.message}
                controlId="validation_fintxprocessamento"
              >
                <Form.Control
                  type="text"
                  {...register("_fintxprocessamento")}
                  maxLength={
                    taxes._fintxprocessamento?.type === "percentual" && 5
                  }
                  onChange={(event) => {
                    if (taxes._fintxprocessamento?.type === "percentual") {
                      setValue(
                        "_fintxprocessamento",
                        verifyPercentualTax(event.target.value)
                      );
                    } else {
                      setValue(
                        "_fintxprocessamento",
                        currencyInputFormatter(event.target.value, currency)
                      );
                    }
                  }}
                  name="_fintxprocessamento"
                  className="form-control col-12"
                  readOnly={isReadOnly}
                  isInvalid={errors._fintxprocessamento?.message}
                />
              </FormField>
            </Form.Row>
          </Col>
          <Col md="6">
            <Form.Row>
              <FormField
                classNameGroup="col-md-6 col-12"
                label={t("form.card.field-label.rebate-rate")}
                errorMessage={errors._fintxrebaite?.message}
                controlId="validation_fintxrebaite"
              >
                <Form.Control
                  type="text"
                  name="_fintxrebaite"
                  maxLength={5}
                  {...register("_fintxrebaite")}
                  onChange={(e) =>
                    setValue("_fintxrebaite", numberFloatMask(e.target.value))
                  }
                  readOnly={isReadOnly}
                  isInvalid={errors._fintxrebaite?.message}
                  className="form-control col-12"
                />
              </FormField>
              <FormField
                classNameGroup="col-md-6 col-12"
                errorMessage={errors._cusSaque?.message}
                label={t("form.card.field-label.withdrawal-cost", { symbol })}
                controlId="validation_cusSaque"
              >
                <Form.Control
                  type="text"
                  name="_cusSaque"
                  {...register("_cusSaque")}
                  onChange={(e) =>
                    setValue(
                      "_cusSaque",
                      currencyInputFormatter(e.target.value, currency)
                    )
                  }
                  isInvalid={errors._cusSaque?.message}
                  className="form-control col-12"
                  readOnly={readOnly}
                />
              </FormField>
            </Form.Row>
            <Form.Row className="row">
              <FormField
                classNameGroup="col-md-6 col-12"
                label={t("form.card.field-label.select-payment-plan")}
                errorMessage={errors._paymentPlan?.message}
                controlId="validation_paymentPlan"
              >
                <Form.Control
                  as="select"
                  name="_paymentPlan"
                  {...register("_paymentPlan")}
                  onChange={(e) => setValue("_paymentPlan", e.target.value)}
                  disabled={!userIsAdmin}
                >
                  {paymentPlans.map((paymentPlan, index) => (
                    <option
                      value={paymentPlan.id}
                      key={index}
                      defaultValue={defaultPaymentPlan === paymentPlan.id}
                    >
                      {paymentPlan.name}
                    </option>
                  ))}
                </Form.Control>
              </FormField>
              <FormField
                classNameGroup="col-md-6 col-12"
                label={t("form.card.field-label.daily-withdrawal-limit", {
                  symbol,
                })}
                errorMessage={errors._finlimitesaque?.message}
                controlId="validation_finlimitesaque"
              >
                <Form.Control
                  type="text"
                  name="_finlimitesaque"
                  {...register("_finlimitesaque")}
                  onChange={(e) =>
                    setValue(
                      "_finlimitesaque",
                      currencyInputFormatter(e.target.value, currency)
                    )
                  }
                  className="form-control col-12"
                  readOnly={readOnly}
                />
              </FormField>
            </Form.Row>
            <Form.Row>
              <FormField
                classNameGroup="col-md-6 col-12"
                label={t("form.card.field-label.courtesy-print-cost", {
                  symbol,
                })}
                errorMessage={errors._fincustimpCort?.message}
                controlId="validation_fincustimpCort"
              >
                <Form.Control
                  type="text"
                  name="_fincustimpCort"
                  {...register("_fincustimpCort")}
                  onChange={(e) =>
                    setValue(
                      "_fincustimpCort",
                      currencyInputFormatter(e.target.value, currency)
                    )
                  }
                  isInvalid={errors._fincustimpCort?.message}
                  className="form-control col-12"
                  readOnly={isReadOnly}
                />
              </FormField>
              <FormField
                classNameGroup="col-md-6 col-12"
                label={t("form.card.field-label.monthly-machine-quota", {
                  symbol,
                })}
                errorMessage={errors._finfranquiamensalmaqingresso?.message}
                controlId="validation_finfranquiamensalmaqingresso"
              >
                <Form.Control
                  type="text"
                  name="_finfranquiamensalmaqingresso"
                  {...register("_finfranquiamensalmaqingresso")}
                  onChange={(e) =>
                    setValue(
                      "_finfranquiamensalmaqingresso",
                      currencyInputFormatter(e.target.value, currency)
                    )
                  }
                  isInvalid={errors._finfranquiamensalmaqingresso?.message}
                  className="form-control col-12"
                  readOnly={readOnly}
                />
              </FormField>
            </Form.Row>
            <Form.Row>{children}</Form.Row>
          </Col>
        </Form.Row>
        <Hr />
        <Withdrawal
          control={control}
          userIsAdmin={userIsAdmin}
          watch={watch}
          errors={errors}
          taxes={taxes}
          setValue={setValue}
          unblockedAt={unblockedAt}
        />
        <Hr />
        <TextH2 className="mt-4">{t("form.card.section.generic")}</TextH2>
        <Form.Row>
          <FormField
            classNameGroup="col-md-4 col-12"
            label={t("form.card.field-label.pdv-administration-fee")}
            errorMessage={errors._fintxminpdvprodutor?.message}
            controlId="validation_fincustoPdv"
          >
            <Form.Control
              type="text"
              name="_fintxminpdvprodutor"
              maxLength={5}
              {...register("_fintxminpdvprodutor")}
              onChange={(e) =>
                setValue(
                  "_fintxminpdvprodutor",
                  numberFloatMask(e.target.value)
                )
              }
              isInvalid={errors._fintxminpdvprodutor?.message}
              className="form-control col-12"
            />
          </FormField>
        </Form.Row>
        <Form.Row>
          <FormField
            classNameGroup="col-md-4 col-12"
            label={t("form.card.field-label.debit-rate")}
            errorMessage={errors._fincustoDebito?.message}
            controlId="validation_fincustoDebito"
          >
            <Form.Control
              type="text"
              name="_fincustoDebito"
              maxLength={5}
              {...register("_fincustoDebito")}
              onChange={(e) =>
                setValue("_fincustoDebito", numberFloatMask(e.target.value))
              }
              isInvalid={errors._fincustoDebito?.message}
              className="form-control col-12"
              readOnly={isReadOnly}
            />
          </FormField>
          <FormField
            classNameGroup="col-md-4 col-12"
            label={t("form.card.field-label.credit-rate")}
            errorMessage={errors._fincustoCredito?.message}
            controlId="validation_fincustoCredito"
          >
            <Form.Control
              {...register("_fincustoCredito")}
              type="text"
              maxLength={5}
              name="_fincustoCredito"
              onChange={(e) =>
                setValue("_fincustoCredito", numberFloatMask(e.target.value))
              }
              isInvalid={errors._fincustoCredito?.message}
              className="form-control col-12"
              readOnly={isReadOnly}
            />
          </FormField>
          <FormField
            classNameGroup="col-md-4 col-12"
            label={t("form.card.field-label.pix-rate")}
            errorMessage={errors._custxpix?.message}
            controlId="validation_custxpix"
          >
            <Form.Control
              type="text"
              name="_custxpix"
              maxLength={5}
              {...register("_custxpix")}
              onChange={(e) =>
                setValue("_custxpix", numberFloatMask(e.target.value))
              }
              isInvalid={errors._custxpix?.message}
              className="form-control col-12"
              readOnly={isReadOnly}
            />
          </FormField>
        </Form.Row>
        <Form.Row>
          <FormField
            classNameGroup="col-md-4 col-12"
            label={t("form.card.field-label.credit-receiving-method")}
            errorMessage={errors._finrecebimentocredito?.message}
            controlId="validation_finrecebimentocredito"
          >
            <Form.Row className="row">
              <InputCheckbox
                active={
                  changeCheck_fintipoCredito === 32 ||
                  changeCheck_fintipoCredito === "D + 32"
                    ? true
                    : null
                }
                disabled={!userIsAdmin || contractNumber <= 0}
                name="D + 32"
                value="D + 32"
                onClick={(e) => {
                  if (userIsAdmin) {
                    setValue("_fintipoCredito", e);
                  } else {
                    userIsNotAdmin();
                  }
                }}
                className="col-md-6 mb-1"
              />
              <InputCheckbox
                active={
                  changeCheck_fintipoCredito === 2 ||
                  changeCheck_fintipoCredito === "D + 2"
                    ? true
                    : null
                }
                disabled={!userIsAdmin || contractNumber <= 0}
                name="D + 2"
                value="D + 2"
                onClick={(e) => {
                  if (userIsAdmin) {
                    setValue("_fintipoCredito", e);
                  } else {
                    userIsNotAdmin();
                  }
                }}
                className="col-md-6 mb-1"
              />
            </Form.Row>
          </FormField>
          <FormField
            classNameGroup="col-md-4 col-12"
            errorMessage={errors._fincustoAntec?.message}
            label={
              <>
                <Form.Row className="row ml-1">
                  {t("form.card.field-label.anticipation-rate")}
                  <DataTip tipContent={t("form.card.tip.anticipation-rate")} />
                </Form.Row>
              </>
            }
            controlId="validation_fincustoAntec"
          >
            <Form.Control
              type="text"
              maxLength={5}
              name="_fincustoAntec"
              onChange={(e) =>
                setValue("_fincustoAntec", numberFloatMask(e.target.value))
              }
              {...register("_fincustoAntec")}
              className="form-control col-12"
            />
          </FormField>
          <FormField
            classNameGroup="col-md-4 col-12"
            label={t("form.card.field-label.technician-daily-cost", { symbol })}
            errorMessage={errors._cusdiariatecnico?.message}
            controlId="validation_cusdiariatecnico"
          >
            <Form.Control
              type="text"
              name="_cusdiariatecnico"
              {...register("_cusdiariatecnico")}
              onChange={(e) =>
                setValue(
                  "_cusdiariatecnico",
                  currencyInputFormatter(e.target.value, currency)
                )
              }
              isInvalid={errors._cusdiariatecnico?.message}
              className="form-control col-12"
              readOnly={readOnly}
            />
          </FormField>
        </Form.Row>
      </Card>
      {!showSubmitButton && (
        <Form.Row className="justify-content-end">
          <Col md="3" sm="12" className="mb-2">
            <CustomButton
              buttonType
              className="btn btn-primary col-12"
              text={t(
                org_id ? "form.card.button.save" : "form.card.button.next"
              )}
            />
          </Col>
        </Form.Row>
      )}
    </Form>
  );
}

export const MAX_PERCENTUAL_PROCESSING_FEE = 100;
//////////////////// COMPONENTs ////////////////////

const Hr = styled.hr``;

const TextH2 = styled.h2`
  color: #171719;
  font-family: Lato;
  font-size: 14px;
  font-style: normal;
  font-weight: 700;
  line-height: 150%;
`;
