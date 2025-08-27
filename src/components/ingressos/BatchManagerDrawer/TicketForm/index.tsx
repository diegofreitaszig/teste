import React from "react";
import {
  Control,
  FieldErrors,
  useFieldArray,
  UseFormSetValue,
} from "react-hook-form";
import { useTranslation } from "react-i18next";

import { Tooltip } from "components/tooltip-new";
import { formatCurrency } from "utils";

import AddCircle2 from "../../../../assets/icons/addCircle2.svg?react";
import TicketIcon from "../../../../assets/icons/ticket-icon-2.svg?react";
import TrashIcon from "../../../../assets/icons/trash-ico.svg?react";

import FormHeader from "../../../v2/FormHeader";
import Input from "../../../v2/Input";

import classNames from "classnames";
import NumberInput from "components/v2/NumberInput";
import { useCurrencyEventContext } from "contexts/currency-event-context";
import { FormData } from "../types";
import "./styles.css";

interface Props {
  control: Control<FormData>;
  errors: FieldErrors<FormData>;
  setValue: UseFormSetValue<FormData>;
  isTicketEditing?: boolean;
}
export const TicketForm = ({
  control,
  errors,
  setValue,
  isTicketEditing,
}: Props) => {
  const { fields, append, remove } = useFieldArray({
    control,
    name: "tickets",
  });

  const {
    t,
    i18n: { language },
  } = useTranslation("tickets", {
    keyPrefix: "batchManagerDrawer",
  });
  const { currencySymbol, currencyDecimalSeparator } =
    useCurrencyEventContext();

  return (
    <div className="event-ticket-form-container">
      {!isTicketEditing && (
        <FormHeader
          title={t("tickets.title")}
          description={t("tickets.description")}
          icon={<TicketIcon />}
        />
      )}
      {fields.map((ticket, i) => {
        return (
          <div
            className={classNames("ticket-form-container", {
              "ticket-form-container--editing": isTicketEditing,
            })}
            key={ticket.id}
          >
            <div className="ticket-form-switch">
              {fields.length > 1 && (
                <button
                  style={{
                    cursor: "pointer",
                    marginBottom: -10,
                    background: "none",
                    border: "none",
                  }}
                  onClick={() => {
                    remove(i);
                  }}
                >
                  <Tooltip
                    text={t("tickets.delete")}
                    children={<TrashIcon />}
                  />
                </button>
              )}
            </div>
            <Input
              control={control}
              label={t("tickets.inputs.nameLabel", { id: i + 1 })}
              placeholder={t("tickets.inputs.namePlaceholder")}
              name={`tickets.${i}.name`}
              error={
                errors?.tickets?.[i]?.name?.message &&
                t(errors?.tickets?.[i]?.name?.message)
              }
              isRequired
            />
            <div className="ticket-form-second-session">
              <Input
                control={control}
                label={t("tickets.inputs.amount")}
                placeholder="0"
                name={`tickets.${i}.amount`}
                type="number"
                isRequired
                error={
                  errors?.tickets?.[i]?.amount?.message &&
                  t(errors?.tickets?.[i]?.amount?.message)
                }
              />
              <NumberInput
                control={control}
                label={t("tickets.inputs.price")}
                placeholder={formatCurrency(0, { language })}
                name={`tickets.${i}.price`}
                isRequired
                numberFormat={{
                  decimalScale: 2,
                  decimalSeparator: currencyDecimalSeparator,
                  prefix: `${currencySymbol} `,
                  allowNegative: false,
                  onBlur: (e) => {
                    const value = e.target.value.replace(/[^0-9,.-]+/g, "");
                    if (value === "") return undefined;

                    setValue(
                      `tickets.${i}.price`,
                      formatCurrency(Number(value.replace(",", ".")), {
                        language,
                      })
                    );
                  },
                }}
                error={
                  errors?.tickets?.[i]?.price?.message &&
                  t(errors?.tickets?.[i]?.price?.message)
                }
              />
            </div>
          </div>
        );
      })}
      <button
        className="ticket-form-button"
        id="add-ticket-button"
        data-testid="batch-manager-add-ticket-button"
        type="button"
        onClick={() => {
          append({
            amount: undefined,
            hasDescription: false,
            name: "",
            price: undefined,
          });
        }}
      >
        <AddCircle2 fill="#2075f4" />
        {t("tickets.add")}
      </button>
    </div>
  );
};
