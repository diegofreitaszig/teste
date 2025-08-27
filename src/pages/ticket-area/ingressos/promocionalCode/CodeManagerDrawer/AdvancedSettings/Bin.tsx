import React, { Fragment } from "react";

import TooltipSvg from "assets/icons/TextTooltip.svg?react";
import AlertSvg from "assets/icons/alert.svg?react";

import Tooltip from "components/v2/Tooltip";
import InputTextarea from "components/v2/InputTextarea";
import "./styles.css";

const Bin = ({ control, errors, t }) => (
  <Fragment>
    <h4 className="select-bin-method-title">
      {t("binTitle")}
      <Tooltip
        position="right"
        icon={<TooltipSvg />}
        content={t("binTooltip")}
      />
    </h4>

    {errors.bin_codes && (
      <p className="method-error-message">
        <AlertSvg />
        {t(`errors.bin_codes.${errors.bin_codes.type}`)}
      </p>
    )}

    <InputTextarea
      control={control}
      name="bin_codes"
      placeholder={t("binPlaceholder")}
    />
  </Fragment>
);

export default Bin;
