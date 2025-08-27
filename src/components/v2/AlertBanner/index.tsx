import React, { useEffect, useState } from "react";
import cn from "classnames";

import WarningIcon from "assets/icons/warning-yellow.svg?react";
import SuccessIcon from "assets/icons/alert-success.svg?react";
import ErrorIcon from "assets/icons/alert-danger.svg?react";
import InfoIcon from "assets/icons/info-icon.svg?react";
import CloseIcon from "assets/icons/close.svg?react";

import "./styles.css";

interface Props {
  message?: string;
  type?: "info" | "warning" | "error" | "success" | "infoPurple";
  title?: string;
  showCloseButton?: boolean;
  onClose?: () => void;
  children?: React.ReactNode;
}

const AlertBanner: React.FC<Props> = ({
  title,
  message,
  type = "info",
  showCloseButton = false,
  onClose,
  children,
}) => {
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    setIsOpen(true);
  }, [showCloseButton]);

  const handleClose = () => {
    setIsOpen(false);
    onClose && onClose();
  };

  return (
    <div
      className={cn("alert-banner", typeMap[type], {
        hidden: !isOpen,
      })}
    >
      <div className="alert-banner-content">
        <div className="alert-banner-title-container">
          <div className="alert-banner-icon-container">{iconMap[type]}</div>
          {title && <h3 className="alert-banner-title">{title}</h3>}
        </div>
        <div className="alert-banner-message-container">
          {message && <p className="alert-banner-message">{message}</p>}
          {children}
        </div>
      </div>
      {showCloseButton && (
        <button className="alert-banner-close-button" onClick={handleClose}>
          <CloseIcon />
        </button>
      )}
    </div>
  );
};

const iconMap = {
  info: <InfoIcon />,
  warning: <WarningIcon />,
  error: <ErrorIcon />,
  success: <SuccessIcon />,
  infoPurple: <InfoIcon className="alert-banner--info-purple" />,
};

const typeMap = {
  info: "info-alert-banner",
  infoPurple: "info-purple-alert-banner",
  warning: "warning-alert-banner",
  error: "danger-alert-banner",
  success: "success-alert-banner",
};

export default AlertBanner;
