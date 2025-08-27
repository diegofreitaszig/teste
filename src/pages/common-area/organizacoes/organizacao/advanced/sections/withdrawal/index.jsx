import React, { useState } from "react";
import { Form } from "react-bootstrap";
import { useTranslation } from "react-i18next";

import FormField from "components/FormField";
import Tooltip from "components/v2/Tooltip";
import { useDialog } from "components/dialogModal";

import "./styles.css";

const Withdrawal = ({ userIsAdmin, errors, taxes, setValue, unblockedAt }) => {
  const { t } = useTranslation("components", { keyPrefix: "advanced" });

  const [withdrawalChecked, setWithdrawalChecked] = useState(!!unblockedAt);

  const dialog = useDialog();

  const onWihdrawalChange = (e) => {
    if (e.target.checked) {
      dialog({
        zIndex: 102,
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
          setWithdrawalChecked(true);
        },
      });
    } else {
      setValue("cashwithdrawal", 0);
      setWithdrawalChecked(false);
    }
  };

  return (
    <>
      <h2 className="title">{t("form.card.section.withdrawal")}</h2>
      <Form.Row className="row">
        <FormField
          classNameGroup="col-md-3 cashWithdrawal"
          errorMessage={errors._finpossibilidadesaque?.message}
          controlId="validation_finpossibilidadesaque"
          label={
            <Form.Row className="ml-1 mt-1 p-0 withdrawal-form-row">
              <input
                data-testid="taxes-withdrawal_before_event-checkbox"
                type="checkbox"
                className="cash-withdrawal-checkbox"
                defaultChecked={!!taxes._finpossibilidadesaque?.value}
                disabled={!userIsAdmin ? true : false}
                name="_finpossibilidadesaque"
                onChange={(e) => {
                  setValue("_finpossibilidadesaque", e.target.checked ? 1 : 0);
                }}
              />
              <span className="label">
                {t("form.card.field-label.enable-withdrawal")}
              </span>

              <Tooltip content={t("form.card.tip.withdrawal-possibility")} />
            </Form.Row>
          }
        >
          <Form.Row className="row ml-1 description">
            {t("form.card.field-label.withdrawal-possibility")}
          </Form.Row>
        </FormField>

        <FormField
          classNameGroup="col-md-3 cashWithdrawal"
          errorMessage={errors.cashwithdrawal?.message}
          controlId="cashwithdrawal"
          label={
            <Form.Row className="ml-1 mt-1 p-0 withdrawal-form-row">
              <Tooltip
                icon={
                  <input
                    type="checkbox"
                    data-testid="taxes-withdrawal_withheld_amount-checkbox"
                    className="cash-withdrawal-checkbox"
                    checked={withdrawalChecked}
                    disabled={!!unblockedAt}
                    name="cashwithdrawal"
                    onChange={onWihdrawalChange}
                  />
                }
                content="Uma vez habilitada, essa opção não pode ser desativada"
              />
              <span className="label">
                {t("form.card.field-label.cashWithdrawal.label")}
              </span>
              <Tooltip content={t("form.card.tip.cashwithdrawal")} />
            </Form.Row>
          }
        >
          <Form.Row className="row ml-1 description">
            {t("form.card.field-label.cashWithdrawal.description")}
          </Form.Row>
        </FormField>
      </Form.Row>
    </>
  );
};

export default Withdrawal;
