import React from "react";
import cn from "classnames";
import { Form } from "react-bootstrap";
import { UseFormWatch } from "react-hook-form";
import { useTranslation } from "react-i18next";

import TicketsSvg from "assets/icons/tickets.svg?react";
import FormField from "components/FormField";
import ButtonGroup from "components/v2/ButtonGroup";
import Input from "components/v2/Input";
import InputCalendar from "components/v2/InputCalendar";
import InputWithSelect from "components/v2/InputWithSelect";
import MultiSelect from "components/v2/MultiSelect";
import AlertBanner from "components/v2/AlertBanner";

import "./styles.css";

interface Props {
  control: any;
  errors: any;
  setValue: (field: string, value: any, options?: any) => void;
  getValues: (field: string) => any;
  watch: UseFormWatch<any>;
  clearErrors: any;
  ticketTypes: { value: number; label: string }[];
  hasSessions?: boolean;
}

const PromoCodeForm = ({
  control,
  errors,
  setValue,
  getValues,
  watch,
  clearErrors,
  ticketTypes,
  hasSessions,
}: Props) => {
  const { t } = useTranslation("tickets", {
    keyPrefix: "promotionalCode.codeManagerDrawer.promoCodeForm",
  });

  const onButtonSwitchClick = (
    field: string,
    dataField: string,
    value: string
  ) => {
    if (getValues(field) !== value) {
      setValue(field, value, { shouldDirty: true });
      setValue(dataField, [], { shouldDirty: true }); // Reset the data field when changing values
    }
  };

  const handleUnlimitedChange = (e: { target: { checked: any } }) => {
    const value = e.target.checked;
    setValue("unlimited", value, { shouldDirty: true });
    if (value) {
      clearErrors("amount");
      setValue("amount", "", { shouldDirty: true });
    }
  };

  return (
    <div className="promo-code-form-wrapper">
      <div>
        <Input
          control={control}
          name="code"
          placeholder={t("codePlaceholder")}
          label={t("code")}
          error={errors.code && t(`errors.code.${errors.code.type}`)}
          isRequired
        />
      </div>

      <div className="single-input-row">
        <InputWithSelect
          control={control}
          selectName="discount_type"
          inputName="discount_value"
          selectOptions={[
            { value: "%", label: "Percentual (%)" },
            { value: "R$", label: "Fixo (R$)" },
          ]}
          setValue={setValue}
          label={t("discount")}
          inputPlaceholder={t("discountPlaceholder")}
          isRequired
          selectError={
            errors.discount_type &&
            t(`errors.discount_type.${errors.discount_type.type}`)
          }
          inputError={
            errors.discount_value &&
            t(`errors.discount_value.${errors.discount_value.type}`)
          }
          type="number"
        />
      </div>

      <div className="double-input-row">
        <InputCalendar
          hasIcon
          control={control}
          position="left"
          name="start_date"
          label={t("startDate")}
          placeholder={t("startDate")}
          error={
            errors.start_date &&
            t(`errors.start_date.${errors.start_date.type}`)
          }
          setValue={setValue}
          watch={watch}
          isRequired
          calendarOptions={{
            minDate: new Date(),
          }}
        />

        <InputCalendar
          hasIcon
          control={control}
          name="end_date"
          label={t("endDate")}
          placeholder={t("endDate")}
          error={
            errors.end_date && t(`errors.end_date.${errors.end_date.type}`)
          }
          setValue={setValue}
          watch={watch}
          isRequired
          switchOnMobile
          calendarOptions={{
            minDate: new Date(),
          }}
        />
      </div>

      <div className="double-input-row amount-container">
        <Input
          control={control}
          name="amount"
          placeholder={t("amountPlaceholder")}
          label={t("amount")}
          error={errors.amount && t(`errors.amount.${errors.amount.type}`)}
          isRequired
          disabled={watch("unlimited")}
          className="custom-mid-input"
          type="number"
        />

        <div
          className={cn("checkbox-wrapper", {
            "checkbox-wrapper--error": !!errors.amount,
          })}
        >
          <Form.Check
            type="checkbox"
            className="p-0"
            id="unlimited"
            checked={watch("unlimited")}
            onChange={handleUnlimitedChange}
            isInvalid={!!errors.unlimited}
          />
          <label htmlFor="unlimited" className="checkbox-label">
            {t("unlimited")}
          </label>
        </div>
      </div>

      <div className="double-button-container">
        <FormField
          classNameLabel="label-input mt-0 mb-2"
          label={t("applyDiscountToTickets")}
          classNameGroup="mb-0"
          controlId="discountTickets"
          isRequired
          errorMessage={errors.types && t(`errors.types.${errors.types.type}`)}
        >
          <ButtonGroup
            items={discountTicketsOptions}
            selected={watch("discountTickets")}
            onChange={(val) =>
              onButtonSwitchClick("discountTickets", "types", val)
            }
          />
        </FormField>

        {watch("discountTickets") === "specific" && (
          <MultiSelect
            control={control}
            name="types"
            placeholder={t("selectTickets")}
            options={ticketTypes}
            error={errors.types && t(`errors.types.${errors.types.type}`)}
            icon={<TicketsSvg />}
          />
        )}
      </div>

      {hasSessions && <AlertBanner title={t("sessionsAlert")} />}
    </div>
  );
};

const tPrefix = "tickets:promotionalCode.codeManagerDrawer.promoCodeForm.";

const discountTicketsOptions = [
  { value: "all", label: tPrefix + "allTickets" },
  { value: "specific", label: tPrefix + "specificTickets" },
];

export default PromoCodeForm;
