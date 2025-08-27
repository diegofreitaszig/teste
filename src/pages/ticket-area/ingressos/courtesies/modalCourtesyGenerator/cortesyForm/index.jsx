import { yupResolver } from "@hookform/resolvers/yup";
import PropTypes from "prop-types";
import React, { Fragment, useEffect, useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import styled from "styled-components";
import Swal from "sweetalert2";
import * as yup from "yup";

import New_api from "services/NewApi";

import FormComponent from "./../formComponent";
import { ModalFooter } from "../modalFooter";

import AddCircle2 from "../../../../../../assets/icons/addCircle2.svg?react";

import "./styles.css";
import { getSessions } from "services/sessions";

CourtesyForm.propTypes = {
  event_id: PropTypes.string,
  slug: PropTypes.string,
  onClose: PropTypes.func,
  changeTypeModal: PropTypes.func,
  setIsDirty: PropTypes.func,
  refresh: PropTypes.func,
};

const MIN_NUMBER = 1;
const MAX_NUMBER = 50;

// Schema
const createFormSchema = (t) =>
  yup.object({
    courtesies: yup.array().of(
      yup.object().shape({
        attendee_name: yup.string(),
        attendee_lastname: yup.string(),
        amount: yup
          .number(t("validation.amount.number"))
          .typeError(t("validation.amount.required"))
          .integer(t("validation.amount.integer"))
          .required(t("validation.amount.required"))
          .min(MIN_NUMBER, t("validation.amount.min", { number: MIN_NUMBER }))
          .max(MAX_NUMBER, t("validation.amount.max", { number: MAX_NUMBER })),
        event_sector_id: yup
          .number()
          .integer()
          .required(t("validation.eventSector")),
        description: yup.string(),
        receiver_email: yup
          .string()
          .trim()
          .email(t("validation.email.email"))
          .required(t("validation.email.required")),
        session_id: yup.number().when("$hasSessions", {
          is: true,
          then: (schema) =>
            schema
              .typeError(t("validation.amount.required"))
              .required(t("validation.amount.required")),
          otherwise: (schema) => schema.nullable(),
        }),
        steward_id: yup.number().integer().nullable(),
      })
    ),
  });

export default function CourtesyForm({
  event_id,
  setIsDirty,
  slug,
  onClose,
  refresh,
  hasSessions,
}) {
  // States
  const [sectors, setSectors] = useState([]);
  const [stewards, setStewards] = useState([]);
  const [sessions, setSessions] = useState(false);
  //

  const { t } = useTranslation("tickets", {
    keyPrefix: "courtesies.modalForm",
  });

  const { t: tg } = useTranslation("global");

  // Hook-Form
  const {
    control,
    register,
    setValue,
    handleSubmit,
    reset,
    trigger,
    formState: { errors, isValid, isDirty },
  } = useForm({
    defaultValues: {
      courtesies: [
        {
          nickname: "",
          description: "",
          receiver_email: "",
          event_sector_id: null,
          attendee_name: "",
          attendee_lastname: "",
          amount: 1,
          steward_id: null,
          session_id: null,
        },
      ],
    },
    mode: "all",
    resolver: yupResolver(createFormSchema(t)),
    context: { hasSessions },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "courtesies",
  });

  // Functions
  const onSubmit = (form) => {
    //
    Swal.fire({
      title: t("alert.submit.title"),
      icon: "info",
      text: t("alert.submit.text"),
      showCancelButton: true,
      confirmButtonText: t("alert.submit.confirmButton"),
      confirmButtonColor: "#1C70E9",
      reverseButtons: true,
      cancelButton: t("alert.submit.cancelButton"),
      showLoaderOnConfirm: true,
      customClass: {
        confirmButton: "courtesy-button-contained",
        cancelButton: "courtesy-button-outline",
      },
    }).then((result) => {
      if (result.isConfirmed) {
        onClose();
        const courtesies = form.courtesies.map((courtesy) => ({
          ...courtesy,
          attendee_lastname: !courtesy.attendee_lastname
            ? null
            : courtesy.attendee_lastname,
          description: !courtesy.description ? null : courtesy.description,
          attendee_name: !courtesy.attendee_name
            ? null
            : courtesy.attendee_name,
        }));
        Swal.fire({
          html: `
          <div class="loading alert-content">
            <svg width="88" height="88" viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M44 11C62.2255 11 77 25.7746 77 44C77 62.2255 62.2255 77 44 77C25.7746 77 11 62.2255 11 44C11 25.7746 25.7746 11 44 11Z" stroke="#C8E6FA" stroke-width="8" stroke-linecap="round"/>
              <path d="M44 11C62.2255 11 77 25.7746 77 44" stroke="#0050C3" stroke-width="8" stroke-linecap="round"/>
            </svg>
          </div>
          <div>
            <h2 class="alert-title">${t("alert.loading.title")}</h2>
            <p class="alert-text">${t("alert.loading.text")}</p>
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

        New_api.post(`events/${event_id}/courtesies`, {
          courtesies,
        })
          .then((res) => {
            let sum = 0;
            res.data.forEach((row) => {
              sum += row.amount;
            });
            Swal.fire({
              title: `${sum} ${t(
                sum > 1
                  ? "alert.post.successMultiple"
                  : "alert.post.successSingle"
              )}`,
              icon: "success",
              text: t("alert.post.text"),
              confirmButtonColor: "#1C70E9",
              confirmButtonText: tg("confirmButtonText"),
            });
            reset();
            refresh();
          })
          .catch(() => {
            Swal.fire({
              title: tg("ops"),
              icon: "error",
              text: tg("internalServerError"),
              confirmButtonText: tg("confirmButtonText"),
            });
          });
      }
    });
  };
  const addMoreCourtesies = () => {
    append({
      event_sector_id: null,
      attendee_name: "",
      nickname: "",
      description: "",
      receiver_email: "",
      attendee_lastname: "",
      amount: 1,
      steward_id: null,
    });
  };
  const listSectors = () => {
    New_api.get(`events/${event_id}/event_sectors`, {
      params: { per_page: Number.MAX_SAFE_INTEGER },
    }).then(({ data: { sectors } }) => {
      const sectorsArray = sectors.map((item) => ({
        id: item.id,
        name: item.name,
        value: item.id,
        label: item.name,
      }));
      setSectors(sectorsArray.sort((a, b) => a.name.localeCompare(b.name)));
    });
  };
  //
  const listStewards = () => {
    New_api.get(`events/${event_id}/stewards`, {
      params: { per_page: Number.MAX_SAFE_INTEGER },
    }).then((res) => {
      const stewardsArray = res.data.data.map((item) => ({
        id: item.id,
        name: item.user.name,
        value: item.id,
        label: item.user.name,
      }));
      setStewards(stewardsArray.sort((a, b) => a.name.localeCompare(b.name)));
    });
  };

  const checkForEventSessions = () => {
    New_api.get(`/events/${event_id}`, {
      params: { fields: ["has_sessions"] },
    }).then(async (res) => {
      if (res.data.has_sessions) {
        const sessions = await getSessions(event_id);
        setSessions(sessions);
      }
    });
  };

  useEffect(() => {
    listSectors();
    listStewards();
    checkForEventSessions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    setIsDirty(isDirty);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isDirty]);

  return (
    <Fragment>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          {fields.map((field, index) => (
            <Fragment key={field.id}>
              <FormComponent
                index={index}
                errors={errors}
                remove={remove}
                sectors={sectors}
                stewards={stewards}
                setValue={setValue}
                register={register}
                trigger={trigger}
                slug={slug}
                length={fields.length}
                control={control}
                sessions={sessions}
                hasSessions={hasSessions}
              />
            </Fragment>
          ))}
          <div>
            <MoreCourtesiesButton type="button" onClick={addMoreCourtesies}>
              <StyleRightLineMoreCourtesies />
              <TextMoreCourtesiesContainer>
                {t("alert.addMoreCourtesies")}
                <AddCircle2 fill="#1C70E9" />
              </TextMoreCourtesiesContainer>
              <StyleLeftLineMoreCourtesies />
            </MoreCourtesiesButton>
          </div>
        </div>
        <ModalFooter
          buttonText={t("alert.submitButton")}
          isValid={isValid}
          courtesiesLength={fields.length}
        />
      </form>
    </Fragment>
  );
}

////////////////////// Quick-send styles //////////////////////

const MoreCourtesiesButton = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  border: none;
  color: #1c70e9;
  font-size: 16px;
  font-weight: 700;
  line-height: 24px;
  justify-content: center;
  background-color: transparent;
  &:hover {
  }
`;

const StyleRightLineMoreCourtesies = styled.div`
  background-color: #1c70e9;
  height: 1px;
  width: 100%;
`;
const StyleLeftLineMoreCourtesies = styled.div`
  background-color: #1c70e9;
  height: 1px;
  width: 100%;
`;
const TextMoreCourtesiesContainer = styled.div`
  width: 50rem;
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  @media (max-width: 768px) {
    width: 90rem;
  }
`;
