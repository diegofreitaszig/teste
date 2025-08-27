import React from "react";
import cn from "classnames";
import { Col } from "react-bootstrap";
import { useTranslation } from "react-i18next";

import ButtonContained from "components/buttonContained";
import InputSwitch from "components/v2/InputSwitch";
import Bin from "./Bin";

import ChevronUp from "assets/icons/new_chevron_up.svg?react";

import "./styles.css";

interface Props {
  showAdvancedSettings: boolean;
  setShowAdvancedSettings: (value: boolean) => void;
  watch: any;
  errors: any;
  control: any;
}

const AdvancedSettings = ({
  showAdvancedSettings,
  setShowAdvancedSettings,
  watch,
  control,
  errors,
}: Props) => {
  const { t } = useTranslation("tickets", {
    keyPrefix: "promotionalCode.codeManagerDrawer.advancedSettings",
  });

  return (
    <>
      <div className="d-flex justify-content-start">
        <ButtonContained
          className="primary-link pl-0 justify-content-start"
          content={
            <div className="d-flex align-items-center">
              {t("title")}
              <ChevronUp
                stroke="#1C70E9"
                className={cn({
                  "promo-code-icon-down": !showAdvancedSettings,
                })}
              />
            </div>
          }
          onClick={() => {
            setShowAdvancedSettings(!showAdvancedSettings);
          }}
        />
      </div>

      {showAdvancedSettings && (
        <Col md="12" className="p-0">
          <div
            className={cn("enable-discount-container d-flex flex-column", {
              "enable-discount-container--bin-error": errors.bin_codes,
            })}
          >
            <div className="d-flex flex-row align-items-center justify-content-between enable-discount-container--switcher">
              <div>
                <h4 className="enable-discount-container-title">
                  {t("applyDiscountToAll")}
                </h4>
                <p className="enable-discount-container-description">
                  {t("applyDiscountToAllDescription")}
                </p>
              </div>
              <div className="d-flex align-items-center justify-content-center">
                <InputSwitch
                  watch={watch}
                  control={control}
                  name="binValidation"
                  label=""
                />
              </div>
            </div>

            {watch("binValidation") && (
              <div>
                <hr className="mb-3" />

                <div className="d-flex flex-column bin-container">
                  <Bin control={control} errors={errors} t={t} />
                </div>
              </div>
            )}
          </div>
        </Col>
      )}
    </>
  );
};

export default AdvancedSettings;
