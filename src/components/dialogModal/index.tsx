import React, { createContext, ReactNode, useContext, useState } from "react";
import Modal from "react-modal";
import { useTranslation } from "react-i18next";

import Warn from "../../assets/icons/warn-exclamation.svg?react";
import Success from "../../assets/icons/checkCircle.svg?react";
import Error from "../../assets/icons/exclamationSign.svg?react";
import Close from "../../assets/icons/close-black.svg?react";

import {
  Button,
  ButtonContent,
  Content,
  Description,
  Header,
  Title,
} from "./styles";
import { Spinner } from "react-bootstrap";

type DialogModalProps = {
  status: "warn" | "success" | "error";
  title?: ReactNode;
  description?: ReactNode;
  cancelButtonText?: string;
  confirmButtonText?: string;
  showCancelButton?: boolean;
  onConfirm?: () => void | Promise<void>;
  onCancel?: () => void | Promise<void>;
  zIndex?: number;
  cancelButtonStyle?: React.CSSProperties;
  confirmButtonStyle?: React.CSSProperties;
};

type ContextProps = (props: DialogModalProps) => void;
const modalContext = createContext<ContextProps>(() => {});

export const DialogModalProvider = ({ children }: { children: ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [props, setProps] = useState({} as DialogModalProps);
  const [isLoading, setIsLoading] = useState(false);

  const { t } = useTranslation("components");

  const handleClose = () => {
    setIsOpen(false);
    setProps({} as DialogModalProps);
    props.onCancel && props.onCancel();
  };
  const handleConfirm = async () => {
    setIsLoading(true);
    if (props.onConfirm) {
      try {
        await props.onConfirm();
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    }
    setIsOpen(false);
    setProps({} as DialogModalProps);
  };

  const dialog = (props: DialogModalProps) => {
    setProps(props);
    setIsOpen(true);
  };

  return (
    <modalContext.Provider value={dialog}>
      {children}
      <Modal
        shouldCloseOnEsc
        onRequestClose={handleClose}
        isOpen={isOpen}
        className="dialog-modal"
        style={{
          content: {
            background: "#FFFFFF",
            width: "fit-content",
            boxShadow: "1px 1px 5px rgba(0, 0, 0, 0.5)",
            borderRadius: "0.5rem",
          },
          overlay: {
            overflow: "auto",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 99999,
          },
        }}
      >
        <Content>
          <Header>
            <div>
              {props.status === "warn" && <Warn />}
              {props.status === "success" && <Success />}
              {props.status === "error" && <Error />}
              <Title>{props.title}</Title>
            </div>
            <div style={{ cursor: "pointer" }} onClick={handleClose}>
              <Close />
            </div>
          </Header>
          <hr className="hr" />
          <Description>{props.description}</Description>
          <ButtonContent>
            {(props.cancelButtonText || props.showCancelButton) && (
              <Button onClick={handleClose} style={props.cancelButtonStyle}>
                {props.cancelButtonText ?? t("dialogModal.cancelButton")}
              </Button>
            )}
            <Button onClick={handleConfirm} style={props.confirmButtonStyle}>
              {isLoading ? (
                <Spinner animation="border" size="sm" />
              ) : (
                props.confirmButtonText ?? "Ok"
              )}
            </Button>
          </ButtonContent>
        </Content>
      </Modal>
    </modalContext.Provider>
  );
};

export const useDialog = () => useContext(modalContext);
