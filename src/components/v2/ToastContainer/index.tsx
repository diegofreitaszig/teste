import React from "react";
import { Bounce, ToastContainer as ToastContainerReact } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import ErrorIcon from "assets/icons/toast-error.svg?react";
import SuccessIcon from "assets/icons/toast-success.svg?react";
import CloseIcon from "assets/icons/toast-close.svg?react";

import "./styles.css";

const ToastContainer = () => {
  return (
    <ToastContainerReact
      autoClose={10000}
      hideProgressBar
      closeOnClick
      transition={Bounce}
      className="toast-container"
      icon={
        (({ type }) => {
          if (type === "success") return <SuccessIcon />;
          if (type === "error") return <ErrorIcon />;
          return null;
        }) as any
      }
      closeButton={({ closeToast }) => (
        <CloseIcon className="close-icon" onClick={closeToast} />
      )}
    />
  );
};

export default ToastContainer;
