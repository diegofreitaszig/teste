import React, { useEffect, useState } from "react";
import CurrencyInput from "react-currency-input";
import Switch from "react-switch";
import Info from "../../../../../../assets/icons/infoTool.svg?react";
import "./styles.css";

// Components
import { DatePicker } from "components/datepicker";
import { ErrorTransalation } from "components/error-transalation";
import { Select } from "components/select";
import { Controller, useFieldArray } from "react-hook-form";
import { useTranslation } from "react-i18next";
import api from "services/api";
import { COLORS } from "services/constants";
import Swal from "sweetalert2";
import { useCreateEvent } from "../../event-create-context";
import EventCreateHeader from "../../event-create-header";
import { fieldWithoutRef } from "../../field-helper";
import { GroupHeader } from "../basic-info/groupHeader";
import { Tooltip } from "components/tooltip-new";

const PricesAndAmounts = (props) => {
  const { useForm } = useCreateEvent();

  const {
    setValue,
    formState: { errors },
    control,
    register,
    watch,
  } = useForm;
  const { fields } = useFieldArray({
    control,
    name: "price_amount.sectors",
    keyName: "_id",
  });
  const [nomenclatures, setNomenclatures] = useState([]);
  const { t } = useTranslation("events");
  const absorb_fee = watch("price_amount.absorb_fee");

  useEffect(() => {
    api
      .get(`/system/nomenclature`)
      .then((res) => {
        setNomenclatures(res.data);
        setValue("price_amount.ticket_nomenclature", {
          value: res.data[0].name,
          label: res.data[0].name,
        });
      })
      .catch(() => {
        Swal.fire({
          title: "Ops!",
          icon: "error",
          text: "Ocorreu um erro interno, por favor tente novamente",
          confirmButtonText: "Ok",
        });
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // const onSubmit = (values: PriceAmountFields) => {
  //   setSectorsStore((prev) => ({ ...prev, sectorLots: values.sectors }));
  //   navigate("daysAndSessions");

  //   setValidationStore((prev) => ({ ...prev, pricesAndAmount: true }));
  //   setStoreState((prev) => ({ ...prev, pricesAndAmounts: values }));
  // };

  return (
    <form id="form-prices-and-amounts">
      <EventCreateHeader />

      <div className="mt-4 event-step">
        <div className="col-12 pl-0">
          <div className="card mt-0">
            <div className="card-body">
              <GroupHeader
                title="Configurações de venda"
                tclass="t t-bold"
                description={
                  "Defina configurações como preços e quantidades de ingressos."
                }
                dclass={"card-description-black mt-2"}
                hr
              />
              <div>
                <div className="form-row">
                  <div className="col-md-3">
                    <label className="form-label">
                      Nomenclatura do bilhete
                    </label>
                    <Controller
                      control={control}
                      name="price_amount.ticket_nomenclature"
                      render={({ field }) => {
                        return (
                          <Select
                            options={nomenclatures.map((item) => ({
                              value: item.name,
                              label: item.name,
                            }))}
                            {...fieldWithoutRef(field)}
                            placeholder="Selecione a nomenclatura"
                          />
                        );
                      }}
                    />
                  </div>
                </div>
              </div>
              <div className="mt-3">
                {fields.map((sector, sectorIndex) => {
                  return (
                    <div className="card py-2" key={sectorIndex}>
                      <div className="table-create-events">
                        <div className="event-sector">
                          <div className="col-md-12">
                            <span>Setor: {(sector as any).name}</span>
                          </div>
                        </div>
                        <table className="table table-sm card-table">
                          <thead className="thead-light">
                            <tr>
                              <th scope="col" className="text-center">
                                Lote
                              </th>
                              <th scope="col" className="text-center">
                                Valor
                              </th>
                              <th scope="col" className="text-center">
                                Qtd
                              </th>
                              <th scope="col" className="text-center">
                                Data Expiração
                              </th>
                              <th scope="col" className="text-center">
                                Canais de vendas
                              </th>
                            </tr>
                          </thead>
                          <tbody className="event-lot-group">
                            {(sector as any).lots.map((lot, lotIndex) => {
                              return (
                                <tr key={lot.id} className="event-lot-group">
                                  <td className="text-center">{lot.name}</td>
                                  <td>
                                    <div className="input-group value-create-events mt-1">
                                      <div className="input-group-prepend">
                                        <span className="input-group-text">
                                          R$
                                        </span>
                                      </div>
                                      <Controller
                                        // @ts-ignore
                                        name={`price_amount.sectors[${sectorIndex}].lots[${lotIndex}].price`}
                                        control={control}
                                        render={({ field }) => {
                                          return (
                                            <CurrencyInput
                                              decimalSeparator=","
                                              thousandSeparator="."
                                              className={`form-control  text-center ${
                                                errors?.price_amount?.sectors?.[
                                                  sectorIndex
                                                ]?.lots?.[lotIndex]?.price
                                                  ? "is-invalid"
                                                  : ""
                                              }`}
                                              id={lot.id}
                                              {...field}
                                            />
                                          );
                                        }}
                                      />
                                      {errors?.price_amount?.sectors?.[
                                        sectorIndex
                                      ]?.lots?.[lotIndex]?.price && (
                                        <div
                                          style={{
                                            position: "absolute",
                                            marginTop: "2.5rem",
                                          }}
                                        >
                                          <small className="text-danger">
                                            <ErrorTransalation
                                              error={
                                                errors?.price_amount?.sectors?.[
                                                  sectorIndex
                                                ]?.lots?.[lotIndex]?.price
                                                  ?.message
                                              }
                                            />
                                          </small>
                                        </div>
                                      )}
                                    </div>
                                  </td>
                                  <td>
                                    <div className="input-group value-create-events mt-1">
                                      <input
                                        className={`form-control text-center ${
                                          errors?.price_amount?.sectors?.[
                                            sectorIndex
                                          ]?.lots?.[lotIndex]?.amount
                                            ? "is-invalid"
                                            : ""
                                        }
                                        `}
                                        type="number"
                                        placeholder="0"
                                        id={lot.id as string}
                                        {...register(
                                          // @ts-ignore
                                          `price_amount.sectors[${sectorIndex}].lots[${lotIndex}].amount`
                                        )}
                                      />
                                      {errors?.price_amount?.sectors?.[
                                        sectorIndex
                                      ]?.lots?.[lotIndex]?.amount && (
                                        <div
                                          style={{
                                            position: "absolute",
                                            marginTop: "2.5rem",
                                          }}
                                        >
                                          <small className="text-danger">
                                            <ErrorTransalation
                                              error={
                                                errors?.price_amount?.sectors?.[
                                                  sectorIndex
                                                ]?.lots?.[lotIndex]?.amount
                                                  ?.message
                                              }
                                            />
                                          </small>
                                        </div>
                                      )}
                                    </div>
                                  </td>
                                  <td>
                                    <div>
                                      <div className="filter-sale value-create-events mt-2">
                                        <Controller
                                          // @ts-ignore
                                          name={`price_amount.sectors[${sectorIndex}].lots[${lotIndex}].expiration`}
                                          control={control}
                                          render={({ field }) => {
                                            return (
                                              <DatePicker
                                                className="text-center"
                                                {...fieldWithoutRef(field)}
                                                value={lot.expiration}
                                                minDate={new Date()}
                                                placeholder={t(
                                                  "events:createEvent.expirationDate"
                                                )}
                                                textAlign="center"
                                                error={
                                                  errors?.price_amount
                                                    ?.sectors?.[sectorIndex]
                                                    ?.lots?.[lotIndex]
                                                    ?.expiration?.message
                                                }
                                              />
                                            );
                                          }}
                                        />
                                      </div>
                                    </div>
                                  </td>
                                  <td className="text-center">
                                    <div className="item-score badge bg-soft-success ">
                                      {t(lot.sales_channel)}
                                    </div>
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="form-row mt-1">
                <div className="col d-flex align-items-center">
                  <Switch
                    handleDiameter={16}
                    onColor="#75d1f2"
                    onHandleColor={COLORS.middleBlue}
                    offColor={COLORS.weakGray}
                    boxShadow="0px 1px 3px 0px #4C4E641F"
                    activeBoxShadow="0px 1px 3px 0px #4C4E641F"
                    offHandleColor={COLORS.white}
                    height={10}
                    width={26}
                    onChange={(e) => {
                      setValue("price_amount.absorb_fee", e);
                    }}
                    checked={absorb_fee}
                    uncheckedIcon={false}
                    checkedIcon={false}
                    id="react_switch"
                  />
                  <label className="ml-2 mb-0" htmlFor="react_switch">
                    Absorver taxa de conveniência
                  </label>
                  <input
                    type="checkbox"
                    style={{ display: "none" }}
                    {...register("price_amount.absorb_fee")}
                  />
                  <Tooltip
                    wrapperClassName="ml-1"
                    text="Ao habilitar, você define horários para cada dia e seleciona os ingressos a serem vendidos em cada sessão."
                  >
                    <Info width={"1rem"} height={"1rem"} />
                  </Tooltip>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};

export default PricesAndAmounts;
