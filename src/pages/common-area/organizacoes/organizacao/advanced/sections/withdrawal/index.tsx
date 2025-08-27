import React from "react";
import { useTranslation } from "react-i18next";

import Tooltip from "components/v2/Tooltip";
import InputCheckbox from "components/v2/InputCheckbox";
import { useDialog } from "components/dialogModal";

import "./styles.css";

const Withdrawal = ({
  control,
  userIsAdmin,
  watch,
  taxes,
  setValue,
  unblockedAt,
}) => {
  const { t } = useTranslation("components", { keyPrefix: "advanced" });

  const dialog = useDialog();

  const onWihdrawalChange = (e) => {
    if (e.target.checked) {
      dialog({
        status: "warn",
        showCancelButton: true,
        title: t("form.card.field-label.cashWithdrawal.modalTitle"),
        description: t("form.card.field-label.cashWithdrawal.modalDescription"),
        confirmButtonText: t("form.card.field-label.cashWithdrawal.confirm"),
        cancelButtonStyle: {
          border: "none",
          color: " #171719",
          fontFamily: "Lato",
          fontSize: "16px",
          fontWeight: 700,
          lineHeight: "150%",
        },
        confirmButtonStyle: {
          borderRadius: "8px",
          background: " #1C70E9",
          color: "#FFF",
          fontFamily: "Lato",
          fontSize: "16px",
          fontWeight: 700,
          lineHeight: "150%",
        },
        onConfirm: () => {
          setValue("cashwithdrawal", 1);
        },
      });
    } else {
      setValue("cashwithdrawal", 0);
    }
  };

  const isInTickets = window.location.pathname.includes("tickets");

  return (
    <>
      <h2 className="title">{t("form.card.section.withdrawal")}</h2>
      <div className="withdrawal-wrapper">
        <div className="withdrawal-checkbox-wrapper">
          <InputCheckbox
            control={control}
            name="_finpossibilidadesaque"
            disabled={!userIsAdmin ? true : false}
            checked={!!watch("_finpossibilidadesaque")}
            className="withdrawal-margin"
          />
          <div>
            <div className="withdrawal-checkbox-info">
              <span className="label">
                {t("form.card.field-label.enable-withdrawal")}
              </span>
              <Tooltip
                className="withdrawal-margin"
                content={t("form.card.tip.withdrawal-possibility")}
              />
            </div>
            <span className="description">
              {t("form.card.field-label.withdrawal-possibility")}
            </span>
          </div>
        </div>

        {isInTickets && (
          <div className="withdrawal-checkbox-wrapper">
            <Tooltip
              content={t("form.card.field-label.cashWithdrawal.helper")}
              hideTooltip={!unblockedAt}
              icon={
                <InputCheckbox
                  control={control}
                  name="cashwithdrawal"
                  disabled={!!unblockedAt}
                  className="withdrawal-margin"
                  onChange={onWihdrawalChange}
                  checked={!!unblockedAt || !!watch("cashwithdrawal")}
                />
              }
            />

            <div>
              <div className="withdrawal-checkbox-info">
                <span className="label">
                  {t("form.card.field-label.cashWithdrawal.label")}
                </span>
                <Tooltip
                  className="withdrawal-margin"
                  content={t("form.card.tip.cashwithdrawal")}
                />
              </div>

              <span className="description">
                {t("form.card.field-label.cashWithdrawal.description")}
              </span>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Withdrawal;
