import React from "react";
import {
  Control,
  FieldErrors,
  UseFormSetValue,
  UseFormWatch,
} from "react-hook-form";
import { TFunction } from "i18next";

import BoxIcon from "../../../../assets/icons/box.svg?react";

import FormHeader from "../../../v2/FormHeader";
import Input from "../../../v2/Input";
import InputSwitch from "../../../v2/InputSwitch";
import InputCalendar from "../../../v2/InputCalendar";
import MultiSelect from "../../../v2/MultiSelect";

import { SaleChannel, FormData } from "../types";

import "./styles.css";

interface Props {
  salesChannels: SaleChannel[];
  control: Control<FormData>;
  errors: FieldErrors<FormData>;
  watch: UseFormWatch<FormData>;
  setValue: UseFormSetValue<any>;
  t: TFunction<"tickets">;
  endDate?: string;
}

const EventBatchForm: React.FC<Props> = ({
  salesChannels,
  endDate,
  setValue,
  control,
  errors,
  watch,
  t,
}) => {
  const hasDocLimit = watch("eventBatch.hasDocLimit");
  return (
    <div className="event-batch-form-wrapper">
      <FormHeader
        title={t("batches.title")}
        description={t("batches.description")}
        icon={<BoxIcon />}
      />
      <div className="event-batch-form">
        <Input
          name="eventBatch.name"
          label={t("batches.inputs.name")}
          placeholder={t("batches.inputs.name")}
          type="text"
          control={control}
          isRequired
          error={
            errors.eventBatch?.name?.message &&
            t(errors.eventBatch?.name?.message)
          }
        />

        <div className="event-batch-form--row">
          <Input
            name="eventBatch.quantityByBatch"
            label={t("batches.inputs.quantityByBatch")}
            placeholder="0"
            type="number"
            control={control}
            isRequired
            error={
              errors.eventBatch?.quantityByBatch?.message &&
              t(errors.eventBatch?.quantityByBatch?.message)
            }
          />

          <InputCalendar
            name="eventBatch.batchClosure"
            label={t("batches.inputs.batchClosure")}
            setValue={setValue}
            watch={watch}
            control={control}
            placeholder={t("batches.inputs.batchClosure")}
            error={
              errors.eventBatch?.batchClosure?.message &&
              t(errors.eventBatch?.batchClosure?.message)
            }
            calendarOptions={{
              minDate: new Date(),
              maxDate: endDate ? new Date(endDate) : undefined,
            }}
          />
        </div>

        <div className="event-batch-form--row">
          <Input
            name="eventBatch.minQuantity"
            label={t("batches.inputs.minQuantity")}
            placeholder="0"
            type="number"
            control={control}
            error={
              errors.eventBatch?.minQuantity?.message &&
              t(errors.eventBatch?.minQuantity?.message)
            }
          />

          <Input
            name="eventBatch.maxQuantity"
            label={t("batches.inputs.maxQuantity")}
            placeholder="0"
            type="number"
            control={control}
            error={
              errors.eventBatch?.maxQuantity
                ? errors.eventBatch?.maxQuantity?.type === "typeError"
                  ? t(`errors.${errors.eventBatch?.maxQuantity?.type}`)
                  : t(errors.eventBatch?.maxQuantity?.message)
                : undefined
            }
          />
        </div>

        <MultiSelect
          options={salesChannels.map((channel) => ({
            value: channel.value,
            label: channel.label,
          }))}
          control={control}
          name="eventBatch.salesChannels"
          label={t("batches.inputs.salesChannelsLabel")}
          placeholder={t("batches.inputs.salesChannelsPlaceholder")}
          error={
            errors.eventBatch?.salesChannels?.message &&
            t(errors.eventBatch?.salesChannels?.message)
          }
          isRequired
        />
        <InputSwitch
          name="eventBatch.hasDocLimit"
          label={t("batches.inputs.hasDocLimit")}
          control={control}
        />
        {hasDocLimit && (
          <Input
            name="eventBatch.docLimit"
            placeholder={t("batches.inputs.docLimitPlaceholder")}
            type="number"
            control={control}
            error={
              errors.eventBatch?.docLimit?.message &&
              t(errors.eventBatch?.docLimit?.message)
            }
            style={{ width: "50%" }}
          />
        )}
      </div>
    </div>
  );
};

export default EventBatchForm;
