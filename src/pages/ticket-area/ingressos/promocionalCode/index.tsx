import React, { Fragment, useCallback, useEffect, useState } from "react";
import Swal from "sweetalert2";
import api from "services/api";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";

import { useAlert } from "contexts/alert-context";

import ToastMessage from "components/v2/ToastMessage";

import ModalCodeComissarios from "./modalCodeComissarios";
import IngressoHeader from "components/subheader";
import New_api from "services/NewApi";
import PageHeader from "components/v2/PageHeader";
import ButtonContained from "components/buttonContained";
import PromotionalCodeTable from "./promotionalCodeTable";
import CodeManagerDrawer from "./CodeManagerDrawer";
import { getSessions, Session } from "services/sessions";

import { CodeListItem } from "./types";

const Codigo = () => {
  const { t } = useTranslation();

  const urlParams = new URLSearchParams(window.location.search);
  const event_id = urlParams.get("event_id");

  const [linkEvent, setLinkEvent] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [sessions, setSessions] = useState<Session[]>(undefined);

  const [selectedRowID, setSelectedRowID] = useState("");

  const [promoterDrawerOpen, setPromoterDrawerOpen] = useState(MODAL_CLOSE);

  const [codeManageDrawerOpen, setCodeManagerDrawerOpen] = useState(false);

  const [code, setCode] = useState({
    discounts: [],
    types: [],
    discount: { types: [] },
    showForm: false,
    options: [],
    percentualdesconto: true,
    status: "hide",
    event_id: null,
    discount_id: null,
  });

  const loadDiscounts = useCallback(() => {
    let isMounted = true;
    setIsLoading(true);
    api
      .get(`discount/get-by-event/${event_id}`)
      .then((res) => {
        if (isMounted) {
          setCode({ ...code, discounts: res.data.descontos });
        }
      })
      .catch(() => {
        if (isMounted) {
          Swal.fire({
            title: "Ops!",
            icon: "error",
            text: t("global.errors.internalServerError"),
            confirmButtonText: t("global.buttons.ok"),
          });
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });

    New_api.get(`/events/${event_id}`, {
      params: { fields: ["link_funz", "slug"] },
    }).then(({ data: { link_funz, slug } }) => {
      if (isMounted) {
        const link = LINK_DEV ? LINK_DEV : link_funz;
        setLinkEvent(link + slug);
      }
    });

    return () => {
      isMounted = false;
    };
    // eslint-disable-next-line
  }, [event_id]);

  const getEventData = () => {
    try {
      New_api.get(`/events/${event_id}`, {
        params: { fields: ["has_sessions"] },
      }).then(async ({ data: { has_sessions } }) => {
        if (!!has_sessions) {
          const sessions = await getSessions(event_id);
          setSessions(sessions.length ? sessions : undefined);
        }
      });
    } catch (error) {
      console.error("Error checking sessions:", error);
    }
  };

  useEffect(() => {
    getEventData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    loadDiscounts();
  }, [loadDiscounts]);

  function openManageCodeDrawer(id: string) {
    setSelectedRowID(id);
    setCodeManagerDrawerOpen(true);
  }

  function openModal2(id) {
    setSelectedRowID(id);
    setPromoterDrawerOpen(MODAL_SHOW);
  }

  function closeModal2(e) {
    setSelectedRowID("");
    setPromoterDrawerOpen(MODAL_CLOSE);
    loadDiscounts();
  }

  const { showAlert } = useAlert();

  const handleDeleteDiscountCode = (item: CodeListItem) => {
    if (!item || item.hasLinkedPurchases) {
      toast.error(
        "Este código não pode ser deletado porque já foi aplicado ou está sendo utilizado em alguma venda."
      );
      return;
    }

    const handleConfirmDelete = async () => {
      await api
        .put(`discounts/${item.id}/delete`, { event_id })
        .then(() => {
          toast(
            <ToastMessage
              message={t("tickets:promotionalCode.alerts.deleteSuccessTitle")}
              description={t(
                "tickets:promotionalCode.alerts.deleteSuccessText",
                {
                  code: item.code.toUpperCase(),
                }
              )}
            />
          );

          setCodeManagerDrawerOpen(false);
          setSelectedRowID("");
          loadDiscounts();
        })
        .catch(() => {
          toast.error("Ocorreu um erro ao deletar cupom!");
        });
    };

    showAlert({
      title: t("tickets:promotionalCode.deleteDiscountTitle"),
      content: (
        <p>
          {t("tickets:promotionalCode.deleteDiscountText", {
            code: item.code.toUpperCase(),
          })}
        </p>
      ),
      confirmButton: t("tickets:promotionalCode.deleteDiscountButton"),
      cancelButton: t("tickets:promotionalCode.cancelButton"),
      variant: "destructive",
      onConfirm: handleConfirmDelete,
    });
  };

  return (
    <Fragment>
      <PageHeader
        className="bg-white"
        title={t("tickets:promotionalCode.title")}
        subtitle={t("tickets:promotionalCode.subtitle")}
      >
        <ButtonContained
          onClick={() => openManageCodeDrawer("")}
          className="primary-contained new-primary-contained"
          content={t("tickets:promotionalCode.newPromotionalCode")}
        />
      </PageHeader>
      <IngressoHeader position={3} evento={event_id} />

      <PromotionalCodeTable
        code={code}
        linkEvent={linkEvent}
        openCodeDrawer={openManageCodeDrawer}
        openPromoterDrawer={openModal2}
        isLoading={isLoading}
        handleDeleteDiscountCode={handleDeleteDiscountCode}
      />

      <CodeManagerDrawer
        isOpen={codeManageDrawerOpen}
        closeDrawer={() => setCodeManagerDrawerOpen(false)}
        item={code.discounts.find((item) => item.id === selectedRowID)}
        eventId={event_id}
        sessions={sessions}
        refresh={() => loadDiscounts()}
        handleDeleteDiscountCode={handleDeleteDiscountCode}
      />

      <ModalCodeComissarios
        status={promoterDrawerOpen}
        id={selectedRowID}
        event_id={event_id}
        discount_id={selectedRowID}
        callback={closeModal2}
      />
    </Fragment>
  );
};

const LINK_DEV = import.meta.env.VITE_LINK_MARKETPLACE_DEV;

const MODAL_CLOSE = "modal-hidden";
const MODAL_SHOW = "modal-show";

export default Codigo;
