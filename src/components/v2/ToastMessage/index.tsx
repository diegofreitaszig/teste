import React from "react";

import SuccessIcon from "assets/icons/toast-success.svg?react";

import "./styles.css";

const ToastMessage = ({
  message,
  description,
  type = "success",
}: {
  message: string;
  description?: string;
  type?: "success";
}) => {
  const Icon = type === "success" ? <SuccessIcon /> : <div></div>;
  return (
    <div className="toast-message">
      {Icon}
      <div className="toast-message-content">
        <span>{message}</span>
        {description && (
          <span className="toast-message-description">{description}</span>
        )}
      </div>
    </div>
  );
};

export default ToastMessage;
