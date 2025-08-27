import { createContext, useContext, useState } from "react";
import PropTypes from "prop-types";
import React from "react";
import { NewSwal } from "components/newSwal";

const AlertContext = createContext(undefined);

export const AlertProvider = ({ children }) => {
  const [alert, setAlert] = useState(null);

  const alertIsOpen = !!alert;

  const showAlert = (options) => {
    setAlert(options);
  };

  const hideAlert = () => {
    setAlert(null);
  };

  return (
    <AlertContext.Provider value={{ showAlert, hideAlert, alertIsOpen }}>
      {children}
      {alert && (
        <NewSwal
          title={alert.title}
          content={alert.content}
          variant={alert.variant}
          confirmButton={alert.confirmButton}
          cancelButton={alert.cancelButton}
          concludedAction={() => {
            if (alert.onConfirm) alert.onConfirm();
            return hideAlert();
          }}
          cancelAction={() => {
            return hideAlert();
          }}
          closeAction={hideAlert}
        />
      )}
    </AlertContext.Provider>
  );
};

AlertProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export const useAlert = () => {
  const context = useContext(AlertContext);
  if (!context) {
    throw new Error("useAlert must be used within an AlertProvider");
  }
  return context;
};
