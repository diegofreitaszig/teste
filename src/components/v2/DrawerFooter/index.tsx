import React from "react";
import { Spinner } from "react-bootstrap";
import cn from "classnames";

import Tooltip from "../Tooltip";

import "./styles.css";

interface Props {
  isLoading?: boolean;
  buttonText: string;
  formId: string;
  disabled?: boolean;
  secondaryButton?: {
    text: string;
    onClick: () => void;
    variant: "danger";
    helperText?: string;
    disabled?: boolean;
  };
}

const DrawerFooter = ({
  isLoading,
  buttonText,
  formId,
  disabled = false,
  secondaryButton,
}: Props) => {
  return (
    <div className="drawer-footer-wrapper">
      {secondaryButton ? (
        <Tooltip
          hideTooltip={
            !(secondaryButton.disabled && secondaryButton.helperText)
          }
          contentClassName="drawer-footer-tooltip"
          content={secondaryButton.helperText || ""}
          icon={
            <button
              type="button"
              onClick={secondaryButton.onClick}
              disabled={!!secondaryButton.disabled}
              className={cn(
                "drawer-footer-confirm-button",
                `drawer-footer-secondary-button--${secondaryButton.variant}`
              )}
            >
              {secondaryButton.text}
            </button>
          }
        />
      ) : null}

      <button
        type="submit"
        disabled={disabled}
        className="drawer-footer-confirm-button"
        form={formId}
      >
        {isLoading ? <Spinner animation="border" size={"sm"} /> : buttonText}
      </button>
    </div>
  );
};

export default DrawerFooter;
