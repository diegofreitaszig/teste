import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { yupResolver } from "@hookform/resolvers/yup";
import cn from "classnames";
import { useTranslation } from "react-i18next";

import DrawerFooter from "components/v2/DrawerFooter";
import Drawer from "components/v2/Drawer";

import api from "services/api";
import { Session } from "services/sessions";

import { getSchema, schemaDefaultValues } from "./schema";
import AdvancedSettings from "./AdvancedSettings";
import PromoCodeForm from "./PromoCodeForm";

import {
  PromoCodeFormData,
  PromoCodeResponse,
  RequestData,
  TicketLotResponse,
} from "./types";
import { CodeListItem } from "../types";
import {
  formatResponseToFormData,
  getFormattedResponseData,
  getSessionsIds,
} from "./utils";
import "./styles.css";

interface Props {
  isOpen: boolean;
  closeDrawer: () => void;
  eventId: string;
  item?: CodeListItem;
  sessions?: Session[];
  refresh: () => void;
  onDelete?: (item: CodeListItem) => void;
  isCupomUsed?: boolean;
  handleDeleteDiscountCode: (item: CodeListItem) => void;
}

const CodeManagerDrawer = ({
  isOpen,
  closeDrawer,
  eventId,
  sessions = undefined,
  refresh,
  item = undefined,
  handleDeleteDiscountCode,
}: Props) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showAdvancedSettings, setShowAdvancedSettings] = useState(false);

  const [ticketTypes, setTicketTypes] = useState<
    { value: number; label: string }[]
  >([]);

  const { t } = useTranslation("tickets", {
    keyPrefix: "promotionalCode.codeManagerDrawer",
  });

  const {
    handleSubmit,
    formState: { errors, isDirty },
    watch,
    control,
    setValue,
    getValues,
    clearErrors,
    reset,
  } = useForm({
    resolver: yupResolver(getSchema(!!sessions)),
    defaultValues: schemaDefaultValues,
  });

  useEffect(() => {
    if (eventId && isOpen && item) {
      loadEditionMode();
    } else if (eventId && isOpen) {
      loadCreationMode();
    }
    //eslint-disable-next-line
  }, [eventId, item, isOpen]);

  function clenupAndClose() {
    closeDrawer();
    reset(schemaDefaultValues);
    setShowAdvancedSettings(false);
  }

  const loadEditionMode = async () => {
    try {
      setIsLoading(true);

      const [responseTickets, responseDiscount] = await Promise.all([
        api.get(`event/ticket-types/${eventId}`),
        api.get(`discount/event/${eventId}/${item.id}`),
      ]);

      const responseTicketsData: TicketLotResponse[] =
        responseTickets.data.tickets;
      const responseDiscountData: PromoCodeResponse = responseDiscount.data;

      const hasAdvancedSettings =
        responseDiscountData.bin_list &&
        responseDiscountData.bin_list.length > 0;

      const mappedTicketTypes = responseTicketsData.map((ticket) => ({
        value: ticket.id,
        label: `[${ticket.lot}] - ${ticket.sector} ${ticket.type}`,
      }));

      const formattedResponse = formatResponseToFormData(
        responseDiscountData,
        hasAdvancedSettings,
        mappedTicketTypes,
        sessions
      );

      setTicketTypes(mappedTicketTypes);

      if (hasAdvancedSettings) {
        setShowAdvancedSettings(true);
      }

      reset(formattedResponse);
    } catch (error) {
      console.error("Erro ao carregar dados do desconto:", error);
      toast.error("Erro ao carregar dados do desconto");
    } finally {
      setIsLoading(false);
    }
  };

  const loadCreationMode = async () => {
    try {
      setIsLoading(true);

      const responseTickets = await api.get(`event/ticket-types/${eventId}`);
      const responseTicketsData: TicketLotResponse[] =
        responseTickets.data.tickets;

      const mappedTicketTypes = responseTicketsData.map((ticket) => ({
        value: ticket.id,
        label: `[${ticket.lot}] - ${ticket.sector} ${ticket.type}`,
      }));

      setTicketTypes(mappedTicketTypes);
    } catch (error) {
      console.error("Erro ao carregar dados do desconto:", error);
      toast.error("Erro ao carregar dados do desconto");
    } finally {
      setIsLoading(false);
    }
  };

  const onSubmit = async (data: PromoCodeFormData) => {
    if (!isDirty) {
      clenupAndClose();
      return;
    }

    setIsSubmitting(true);
    try {
      const formattedData = getFormattedResponseData(
        data,
        eventId,
        item && item.id ? item.id.toString() : undefined
      );

      const types =
        data.discountTickets === "all"
          ? ticketTypes.map((type) => type.value)
          : (data.types || []).map((type) => type.value);

      const requestData: RequestData = {
        discount: formattedData,
        types,
      };

      if (!!sessions) {
        const sessionsSelected =
          data.applyDiscountToAllSessions === "all"
            ? getSessionsIds(sessions)
            : data.applyDiscountToSession;

        requestData.sessions = sessionsSelected;
      }

      await api.post("discount/create-or-update", requestData);

      toast.success(
        t(item && item.id ? "alerts.editSuccess" : "alerts.createSuccess", {
          code: data.code,
        })
      );
      clenupAndClose();
      refresh();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Erro ao criar código promocional"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Drawer
      open={isOpen}
      onClose={clenupAndClose}
      className="code-manager-drawer"
      isLoading={isLoading}
      header={item ? t("editTitle") : t("createTitle")}
    >
      <div className="promotional-code-wrapper">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className={cn("promotional-code-form", {
            "promotional-code-form--open": showAdvancedSettings,
          })}
          id="promotional-code-form"
        >
          <PromoCodeForm
            errors={errors}
            ticketTypes={ticketTypes}
            setValue={setValue}
            getValues={getValues}
            watch={watch}
            clearErrors={clearErrors}
            control={control}
            hasSessions={!!sessions}
          />

          <hr className="mt-2" />

          <AdvancedSettings
            showAdvancedSettings={showAdvancedSettings}
            setShowAdvancedSettings={setShowAdvancedSettings}
            watch={watch}
            control={control}
            errors={errors}
          />
        </form>

        <DrawerFooter
          disabled={item && !isDirty}
          isLoading={isLoading || isSubmitting}
          buttonText={!!item ? t("editButton") : t("createButton")}
          formId="promotional-code-form"
          secondaryButton={
            item && {
              text: t("deleteButton"),
              onClick: () => handleDeleteDiscountCode(item),
              variant: "danger",
              disabled: isSubmitting || item.hasLinkedPurchases,
            }
          }
        />
      </div>
    </Drawer>
  );
};

export default CodeManagerDrawer;
