import PropTypes from "prop-types";
// React Imports
import React, { useState } from "react";
import { BiLoaderAlt } from "react-icons/bi";
import styled from "styled-components";
import { useTranslation } from "react-i18next";
import Swal from "sweetalert2";

import DrawerHeader from "components/v2/DrawerHeader";
import Drawer from "components/v2/Drawer";

import ModalTypeButton from "components/modalTypeButton";

import { COLORS, SPACINGS } from "services/constants";

import CourtesyForm from "./cortesyForm";

import EditFile from "assets/icons/editFile.svg?react";
import FileArrowDown from "assets/icons/fileArrowDown.svg?react";

import { CourtesyUploader } from "./courtesyUploader";
import { uploadCourtesies } from "../service";

ModalCourtesyGenerator.propTypes = {
  event_id: PropTypes.string,
  toggleFunction: PropTypes.shape({
    isOpen: PropTypes.bool,
    closeModal: PropTypes.func,
  }),
  refresh: PropTypes.func,
};

export default function ModalCourtesyGenerator({
  event_id,
  slug,
  toggleFunction: { isOpen, closeModal },
  refresh,
  hasSessions,
}) {
  // States
  const [typeModalCourtesy, setTypeModalCourtesy] = useState("courtesyForm");
  const [selectedFile, setSelectedFile] = useState();
  const [isDirty, setIsDirty] = useState(false);
  //

  const { t } = useTranslation("tickets", {
    keyPrefix: "courtesies.modalGenerator",
  });
  const { t: ctr } = useTranslation("tickets");

  const { t: tg } = useTranslation("global");

  // Functions
  const changeTypeModal = (type) => {
    setTypeModalCourtesy(type);
  };

  const onSelectFile = (e) => {
    if (!e) {
      setIsDirty(false);
      setSelectedFile(undefined);
      return;
    }
    setIsDirty(true);
    setSelectedFile(e);
  };

  const onClose = () => {
    closeModal(typeModalCourtesy === "response" ? true : false);
    setTypeModalCourtesy("courtesyForm");
  };

  const handleDownloadFileClick = (e) => {
    try {
      e.stopPropagation();
      if (selectedFile) {
        const href = URL.createObjectURL(selectedFile);
        const link = document.createElement("a");
        link.href = href;
        link.setAttribute("download", selectedFile.name);
        document.body.appendChild(link);
        link.click();
        URL.revokeObjectURL(href);
        document.body.removeChild(link);
      }
    } catch {}
  };

  const handleSubmit = () => {
    Swal.fire({
      showCancelButton: true,
      title: t("alert.submit.title"),
      icon: "warning",
      text: t("alert.submit.text"),
      confirmButtonColor: "#0050c3",
      confirmButtonText: `<span>${t("alert.submit.confirmButton")}</span>`,
      reverseButtons: true,
      cancelButton: tg("back"),
      customClass: {
        confirmButton: "courtesy-button-contained",
        cancelButton: "courtesy-button-outline",
      },
    }).then(async (result) => {
      if (result.isConfirmed) {
        Swal.fire({
          html: `
                  <div class="loading alert-content">
                    <svg width="88" height="88" viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M44 11C62.2255 11 77 25.7746 77 44C77 62.2255 62.2255 77 44 77C25.7746 77 11 62.2255 11 44C11 25.7746 25.7746 11 44 11Z" stroke="#C8E6FA" stroke-width="8" stroke-linecap="round"/>
                      <path d="M44 11C62.2255 11 77 25.7746 77 44" stroke="#0050C3" stroke-width="8" stroke-linecap="round"/>
                    </svg>
                  </div>
                  <div>
                    <h2 class="alert-title">${ctr(
                      "courtesies.modalForm.alert.processing"
                    )}</h2>
                    <p class="alert-text">${ctr(
                      "courtesies.modalForm.alert.loading.text"
                    )}</p>
                  </div>
                  `,
          showCancelButton: false,
          showConfirmButton: false,
          allowOutsideClick: false,
          allowEscapeKey: false,
          allowEnterKey: false,
          timerProgressBar: true,
          willOpen: () => {
            Swal.showLoading();
          },
        });
        const { error, success } = await uploadCourtesies(
          selectedFile,
          event_id
        );

        if (success) {
          Swal.fire({
            title: t("alert.ongoing.title"),
            icon: "info",
            confirmButtonColor: "#0050c3",
            text: t("alert.ongoing.text"),
            confirmButtonText: t("alert.ongoing.confirmButtonText"),
          });
          onClose();
          setSelectedFile(undefined);
        } else {
          console.log("error:", error);
          Swal.fire({
            title: t("global:errors.ops"),
            icon: "error",
            text: t("global:errors.serverError"),
            confirmButtonText: t("confirmButtonText"),
          });
        }
      }
    });
  };

  const navigationAlertText = (typeModal) => {
    if (typeModal === "courtesyUpload") {
      return t("alert.isDirty.textCourtesyForm");
    } else {
      return t("alert.isDirty.textCourtesyUpload");
    }
  };

  const handleRenderModal = (typeModal) => {
    if (isDirty) {
      Swal.fire({
        title: t("alert.isDirty.title"),
        icon: "info",
        text: navigationAlertText(typeModal),
        showCancelButton: true,
        confirmButtonText: t("alert.isDirty.confirmButton"),
        confirmButtonColor: "#0050c3",
        reverseButtons: true,
        cancelButton: t("alert.isDirty.cancelButton"),
        customClass: {
          cancelButton: "courtesy-button-outline",
          confirmButton: "courtesy-button-outline",
        },
      })
        .then((result) => {
          if (result.isConfirmed) {
            setTypeModalCourtesy(typeModal);
          }
        })
        .finally(() => {
          if (selectedFile) {
            setSelectedFile(undefined);
          }
        });
    } else {
      setTypeModalCourtesy(typeModal);
    }
  };

  const renderModalContent = (typeModalCourtesy) => {
    switch (typeModalCourtesy) {
      case "courtesyUpload":
        return (
          <CourtesyUploader
            onSelectFile={onSelectFile}
            selectedFile={selectedFile}
            handleDownloadFileClick={handleDownloadFileClick}
            handleSubmit={handleSubmit}
            eventSlug={slug}
          />
        );
      case "load":
        return (
          <LoadingContainer>
            <LoadingIcon color={COLORS.darkBlue} size={150} />
          </LoadingContainer>
        );
      case "courtesyForm":
        return (
          <CourtesyForm
            onClose={onClose}
            event_id={event_id}
            slug={slug}
            changeTypeModal={changeTypeModal}
            setIsDirty={setIsDirty}
            refresh={refresh}
            hasSessions={hasSessions}
          />
        );
      default:
        return null;
    }
  };

  return (
    <Drawer open={isOpen} onClose={onClose}>
      <ModalContainer>
        <DrawerHeader title={t("title")} onClose={onClose} removeSidePadding />

        <div>
          <ModalTypeButtonContainer className="row">
            <div className="col-md-12">
              <div className="row">
                <div className="col-6 pr-0">
                  <ModalTypeButton
                    handleClick={() => handleRenderModal("courtesyForm")}
                    title={t("modalTypeButton.insert")}
                    modalType="courtesyForm"
                    typeModalCourtesy={typeModalCourtesy}
                  >
                    <EditFile />
                  </ModalTypeButton>
                </div>
                <div className="col-6 pl-3">
                  <ModalTypeButton
                    handleClick={() => handleRenderModal("courtesyUpload")}
                    title={t("modalTypeButton.import")}
                    modalType="courtesyUpload"
                    typeModalCourtesy={typeModalCourtesy}
                  >
                    <FileArrowDown />
                  </ModalTypeButton>
                </div>
              </div>
            </div>
          </ModalTypeButtonContainer>
        </div>
        {renderModalContent(typeModalCourtesy)}
      </ModalContainer>
    </Drawer>
  );
}

//////////////// Modal styles ///////////////////
const ModalTypeButtonContainer = styled.div`
  padding-top: 1rem;
`;

const ModalContainer = styled.div`
  padding: 0 ${SPACINGS.space2} 0 ${SPACINGS.space2};
  display: flex;
  justify-content: flex-start;
  flex-direction: column;
  height: 100%;
  width: 100%;
  overflow-y: auto;
  overflow-x: hidden;
`;

const LoadingContainer = styled.div`
  min-width: 32px;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
`;

const LoadingIcon = styled(BiLoaderAlt)`
  animation: rotate 1.5s linear infinite;
  @keyframes rotate {
    to {
      transform: rotate(360deg);
    }
  }
`;
