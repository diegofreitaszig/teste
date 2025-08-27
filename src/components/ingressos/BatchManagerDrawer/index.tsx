import React, { useState, useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { useForm, SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from "react-toastify";
import cn from "classnames";

import { getFormSchema } from "./schema";
import { schemaDefaultValues } from "./schema/defaultValues";

import {
  createLot,
  editLot,
  fetchSalesChannels,
  fetchSessions,
} from "./service";
import { SaleChannel, FormData } from "./types";
import { Session } from "services/sessions";

import EventBatchForm from "./EventBatchForm";
import SessionPickerForm from "./SessionPickerForm";
import { TicketForm } from "./TicketForm";

import DrawerFooter from "components/v2/DrawerFooter";
import Drawer from "components/v2/Drawer";

import "./styles.css";

interface Props {
  toggleFunction: {
    isOpen: boolean;
    closeDrawer: () => void;
  };
  loteId?: number;
  eventId: number;
  id: number; // sectorId when creating and loteId when editing
  hasSessions: boolean;
  setRefetch: React.Dispatch<React.SetStateAction<boolean>>;
  isEditing?: FormData; // there's a parseResponseData function that returns this shape
  isTicketEditing?: boolean;
  previousLoteData?: { total_sold: number };
  endDate?: string;
}

const BatchManagerDrawer = ({
  toggleFunction: { isOpen, closeDrawer },
  eventId,
  id,
  hasSessions,
  setRefetch,
  isEditing,
  isTicketEditing,
  previousLoteData,
  endDate,
}: Props) => {
  const { t } = useTranslation("tickets", {
    keyPrefix: "batchManagerDrawer",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [salesChannels, setSalesChannels] = useState<SaleChannel[]>([]);
  const [sessions, setSessions] = useState<Session[]>([]);

  const {
    control,
    setValue,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<FormData>({
    resolver: yupResolver(
      getFormSchema(hasSessions, isTicketEditing, previousLoteData)
    ),
    defaultValues: schemaDefaultValues,
  });

  const loadSaleChannels = async () => {
    const data = await fetchSalesChannels(t("error-alert"));
    setSalesChannels((prev) => [...prev, ...data]);
  };

  const loadSessions = async () => {
    const data = await fetchSessions(t("error-alert"), eventId);
    setSessions(data);
  };

  useEffect(() => {
    loadSaleChannels();
    loadSessions();
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    if (isEditing) {
      reset(isEditing);
    }
    // eslint-disable-next-line
  }, [isEditing]);

  useEffect(() => {
    if (errors.sessions) {
      const targetElement = document.getElementById("lot-drawer-sessions");

      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }
  }, [errors]);

  const handleClose = () => {
    reset(schemaDefaultValues);
    closeDrawer();
  };

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    setIsLoading(true);
    try {
      const formData = {
        ...data,
        sessions:
          data.sessions.length === 0
            ? sessions.flatMap((session) => session.sessions.map((s) => s.id))
            : data.sessions,
      };

      if (isEditing) {
        await editLot({
          hasSessions,
          formData,
          batchId: id,
        });
      } else {
        await createLot({
          hasSessions,
          formData,
          eventId,
          sectorId: id,
        });
      }
      handleClose();
      setRefetch(true);
      toast.success(
        isEditing ? t("alerts.successEdit") : t("alerts.successCreate")
      );
    } catch (error) {
      toast.error(t("alerts.error"));
    } finally {
      setIsLoading(false);
    }
  };

  const editingSessions = useMemo(() => {
    if (isOpen && isEditing) {
      return isEditing.sessions;
    }
    return [];
  }, [isEditing, isOpen]);

  const title = useMemo(() => {
    if (isTicketEditing) {
      return t("title.editTicket");
    }
    return isEditing ? t("title.edit") : t("title.create");
  }, [isTicketEditing, isEditing, t]);

  const buttonText = useMemo(() => {
    if (isTicketEditing) {
      return t("title.editTicket");
    }
    return isEditing ? t("title.editButton") : t("title.create");
  }, [isTicketEditing, isEditing, t]);

  return (
    <Drawer open={isOpen} onClose={handleClose} header={title}>
      <div className="lot-drawer-container">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className={cn("create-batch-drawer", {
            "create-batch-drawer--no-session": !hasSessions,
          })}
          id="create-lot-form"
        >
          {!isTicketEditing && (
            <>
              {!!hasSessions && (
                <SessionPickerForm
                  setValue={setValue}
                  errors={errors}
                  sessions={sessions}
                  defaultSelected={editingSessions}
                  t={t}
                />
              )}
              <EventBatchForm
                control={control}
                watch={watch}
                errors={errors}
                setValue={setValue}
                salesChannels={salesChannels}
                endDate={endDate}
                t={t}
              />
            </>
          )}
          <TicketForm
            control={control}
            errors={errors}
            setValue={setValue}
            isTicketEditing={isTicketEditing}
          />
        </form>
        <DrawerFooter
          formId="create-lot-form"
          isLoading={isLoading}
          buttonText={buttonText}
          disabled={!isDirty || isSubmitting}
        />
      </div>
    </Drawer>
  );
};

export default BatchManagerDrawer;
