import React, { useState, useEffect } from "react";
import { Row, Col } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import axios from "axios";
import "./styles.css";
import { Controller } from "react-hook-form";
import { applyErrorClass } from "utils/apply-error-class";
import { ErrorTransalation } from "../error-transalation";

const ControlledEventAddress = ({
  register,
  control,
  errors: addressErrors,
  setValue,
  clearErrors,
  getValues,
}) => {
  const { t } = useTranslation();
  const [isLoading, setIsLoading] = useState(false);
  const [showFields, setShowFields] = useState(false);
  const [zipSuccess, setZipSuccess] = useState(false);

  const [zipcode, setZipcode] = useState("");

  const fetchAddressByZipcode = async () => {
    if (zipcode.length >= 8) {
      setIsLoading(true);
      try {
        const { data } = await axios.get(
          `https://viacep.com.br/ws/${zipcode}/json/`,
          {
            timeout: 5000,
          }
        );

        if (!data.erro && data.localidade) {
          setValue("basic_info.address.street", data.logradouro);
          setValue("basic_info.address.neighborhood", data.bairro);
          setValue("basic_info.address.state", data.uf);
          setValue("basic_info.address.zip_code", data.cep);
          setValue("basic_info.address.city", data.localidade);
          clearErrors("basic_info.address.street");
          clearErrors("basic_info.address.neighborhood");
          clearErrors("basic_info.address.state");
          clearErrors("basic_info.address.zip_code");
          clearErrors("basic_info.address.city");
          setZipSuccess(true);
        } else {
          setZipSuccess(false);
        }
      } catch (error) {
        console.error("Erro ao buscar o CEP:", error);
        setZipSuccess(false);
      } finally {
        setIsLoading(false);
        setShowFields(true);
      }
    }
  };

  useEffect(() => {
    fetchAddressByZipcode();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zipcode]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name === "basic_info.address.zip_code") {
      setZipcode(value.replace(/\D/g, ""));
    }
  };

  const handleZipcodeKeypress = (e) => {
    if (!/[0-9]/.test(e.key)) {
      e.preventDefault();
    }
  };
  const errors = addressErrors?.address ?? {};

  return (
    <div>
      <Row className="pr-2">
        <Col md={5} className="pr-0">
          <div>
            <label className="form-label">
              {t("events:createEvent:zipCode")}
            </label>
            <Controller
              name="basic_info.address.zip_code"
              control={control}
              render={({ field }) => {
                return (
                  <input
                    {...field}
                    type="text"
                    className={`form-control ${applyErrorClass(
                      errors,
                      "zip_code"
                    )}`}
                    value={field.value}
                    placeholder={t("events:createEvent:zipCode")}
                    onChange={(e) => {
                      field.onChange(e);
                      handleInputChange(e);
                    }}
                    onKeyUp={handleZipcodeKeypress}
                    maxLength="8"
                  />
                );
              }}
            />
            {errors.zip_code && (
              <small className="text-danger">
                <ErrorTransalation error={errors?.zip_code?.message} />
              </small>
            )}
          </div>
        </Col>
        {isLoading ? (
          <Col className="cep-info">
            <span>{t("events:createEvent:searchingZipCode")}</span>
          </Col>
        ) : (
          <Col className="cep-info">
            <a
              rel="noopener noreferrer"
              href="https://buscacepinter.correios.com.br/app/endereco/index.php"
              target="_blank"
            >
              {t("events:createEvent:dontKnowMyZipCode")}
            </a>
          </Col>
        )}
        {(showFields || !!zipcode) && (
          <Row className="m-0">
            <Col md={5} className="form-group pr-0">
              <label className="form-label">
                {t("events:createEvent:address")}
              </label>
              <input
                type="text"
                className={`form-control ${applyErrorClass(errors, "street")}`}
                placeholder={t("events:createEvent:address")}
                readOnly={
                  isLoading ||
                  (zipSuccess && !!getValues("basic_info.address.street"))
                }
                {...register("basic_info.address.street")}
              />
              {errors.street && (
                <small className="text-danger">
                  <ErrorTransalation error={errors?.street?.message} />
                </small>
              )}
            </Col>
            <Col md={2} className="form-group pr-0">
              <label className="form-label">
                {t("events:createEvent:number")}
              </label>
              <input
                type="text"
                className={`form-control ${applyErrorClass(errors, "number")}`}
                placeholder={t("events:createEvent:number")}
                readOnly={isLoading}
                {...register("basic_info.address.number")}
              />
              {errors.number && (
                <small className="text-danger">
                  <ErrorTransalation error={errors?.number?.message} />
                </small>
              )}
            </Col>
            <Col md={5} className="form-group pr-0">
              <label className="form-label">
                {t("events:createEvent:complement")}
              </label>
              <input
                className={`form-control ${applyErrorClass(
                  errors,
                  "complement"
                )}`}
                placeholder={t("events:createEvent:complement")}
                {...register("basic_info.address.complement")}
              />
              {errors.complement && (
                <small className="text-danger">
                  <ErrorTransalation error={errors?.complement?.message} />
                </small>
              )}
            </Col>
            <Col md={5} className="form-group pr-0">
              <label className="form-label">
                {t("events:createEvent:neighborhood")}
              </label>
              <input
                type="text"
                className="form-control"
                placeholder={t("events:createEvent:neighborhood")}
                readOnly={isLoading || zipSuccess}
                {...register("basic_info.address.neighborhood")}
              />
              {errors.neighborhood && (
                <small className="text-danger">
                  <ErrorTransalation error={errors?.neighborhood?.message} />
                </small>
              )}
            </Col>
            <Col md={4} className="form-group pr-0">
              <label className="form-label">
                {t("events:createEvent:city")}
              </label>
              <input
                type="text"
                className="form-control"
                placeholder={t("events:createEvent:city")}
                readOnly={isLoading || zipSuccess}
                {...register("basic_info.address.city")}
              />
              {errors.city && (
                <small className="text-danger">
                  <ErrorTransalation error={errors?.city?.message} />
                </small>
              )}
            </Col>
            <Col md={3} className="form-group pr-0">
              <label className="form-label">
                {t("events:createEvent:state")}
              </label>
              <input
                type="text"
                className="form-control"
                placeholder={t("events:createEvent:state")}
                readOnly={isLoading || zipSuccess}
                {...register("basic_info.address.state")}
              />
              {errors.state && (
                <small className="text-danger">
                  <ErrorTransalation error={errors?.state?.message} />
                </small>
              )}
            </Col>
            <Col md={5} className="form-group pr-0">
              <label className="form-label">
                {t("events:createEvent:fantasyAddressName")}
              </label>
              <input
                className="form-control"
                placeholder={t("events:createEvent:fantasyAddressNameExample")}
                {...register("basic_info.address.name")}
              />
              {errors.name && (
                <small className="text-danger">
                  <ErrorTransalation error={errors?.name?.message} />
                </small>
              )}
            </Col>
          </Row>
        )}
      </Row>
    </div>
  );
};

export default ControlledEventAddress;
