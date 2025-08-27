import React, { Fragment, useEffect, useState } from "react";
import Form from "react-bootstrap/Form";
import { Controller } from "react-hook-form";
import Select from "react-select";
import styled from "styled-components";
import { useTranslation } from "react-i18next";

import { COLORS } from "services/constants";

import ToggleSwitch from "components/toggleSwitch";
import { ToolTip } from "components/tooltip";
import FormField from "components/FormField";
import SessionPicker from "../sessionPicker";

import InfoTool from "../../../../../../assets/icons/questionIcon.svg?react";
import TrashCan from "../../../../../../assets/icons/courtesy_trash_bin.svg?react";
import { parseResponseToExpectedFormat } from "components/v2/SessionFilter/utils";
import ReactTooltip from "react-tooltip";

const FormComponent = ({
  index,
  errors,
  setValue,
  register,
  sectors,
  stewards,
  length,
  remove,
  slug,
  control,
  trigger,
  sessions,
  hasSessions,
}) => {
  const switchStyles = (shouldHighlightError) => {
    return {
      control: (control) => ({
        ...control,
        cursor: "pointer",
        boxShadow: "none",
        width: "100%",
        padding: "0.1rem",
        borderColor:
          errors?.courtesies?.[index]?.event_sector_id?.message &&
          shouldHighlightError
            ? "#dc3545"
            : "#ced4da",
        borderRadius: "0.5rem",
      }),
      placeholder: (placeholder) => ({
        ...placeholder,
        color: "#767380",
      }),
      option: (option, state) => ({
        ...option,
        color: "#171719",
        cursor: "pointer",
        backgroundColor: state.isSelected
          ? "#C8E6FA"
          : state.isFocused
          ? "#EAE9ED"
          : "transparent",
      }),
      menuList: (menuList) => ({
        ...menuList,
        borderRadius: "0.5rem",
      }),
      menu: (menu) => ({
        ...menu,
        borderRadius: "0.5rem",
      }),
      singleValue: (singleValue) => ({
        ...singleValue,
        color: "#171719",
        borderRadius: "0.5rem",
      }),
      dropdownIndicator: (dropdownIndicator) => ({
        ...dropdownIndicator,
        color: "#171719",
      }),
    };
  };

  const currentDate = new Date();
  const day = String(currentDate.getDate()).padStart(2, "0");
  const month = String(currentDate.getMonth() + 1).padStart(2, "0");
  const year = currentDate.getFullYear();
  const [shouldShowStewardSelector, setShouldShowStewardSelector] = useState(
    false
  );
  const [availableSectors, setAvailableSectors] = useState(sectors);
  const [selectedSector, setSelectedSector] = useState(null);

  // Get the selected session value
  const selectedSessionId =
    control._formValues?.courtesies?.[index]?.session_id;

  useEffect(() => {
    if (selectedSessionId) {
      const selectedSession = sessions
        .flatMap((day) => day.sessions)
        .find((session) => session.id === selectedSessionId);
      const filteredSectors = sectors.filter((sector) =>
        selectedSession.eventSectorsNames.includes(sector.label.trim())
      );
      setAvailableSectors(filteredSectors);
      // Reset both the form value and the selected sector state
      setValue(`courtesies.${index}.event_sector_id`, null);
      setSelectedSector(null);
    }
    // eslint-disable-next-line
  }, [selectedSessionId, sectors, setValue, index]);

  const { t } = useTranslation("tickets", {
    keyPrefix: "courtesies.modalForm",
  });

  useEffect(() => {
    setValue(
      `courtesies.${index}.nickname`,
      `cortesia-${slug}-${day}-${month}-${year}`
    );

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Fragment>
      <div className="row courtesy-form">
        <div className="col-md-12">
          <div className="row justify-content-between pl-3 pr-3 align-items-center">
            <CourtesyPositionText>
              {t("title")} {index + 1}
            </CourtesyPositionText>
            {length > 1 && (
              <RemoveButton type="button" onClick={() => remove(index)}>
                <TrashCan stroke="#2F2E33" />
              </RemoveButton>
            )}
          </div>
          <div className="row">
            <div className="col-6 pr-0">
              <FormField
                label={t("label.name")}
                classNameLabel="custom-label"
                errorMessage={
                  errors?.courtesies?.[index]?.attendee_name?.message
                }
                controlId={`validationAttendee_name${index}`}
              >
                <Form.Control
                  {...register(`courtesies.${index}.attendee_name`)}
                  name={`courtesies.${index}.attendee_name`}
                  className="custom-input-form"
                  autoComplete="nope"
                  type="text"
                  placeholder={t("placeholder.name")}
                  isInvalid={
                    errors?.courtesies?.[index]?.attendee_name?.message
                  }
                />
              </FormField>
            </div>
            <div className="col-6 pl-3">
              <FormField
                label={t("label.lastName")}
                classNameLabel="custom-label"
                errorMessage={
                  errors?.courtesies?.[index]?.attendee_lastname?.message
                }
                controlId={`validationAttendee_lastname${index}`}
              >
                <Form.Control
                  {...register(`courtesies.${index}.attendee_lastname`)}
                  name={`courtesies.${index}.attendee_lastname`}
                  className="custom-input-form"
                  autoComplete="nope"
                  type="text"
                  placeholder={t("placeholder.lastName")}
                  isInvalid={
                    errors?.courtesies?.[index]?.attendee_lastname?.message
                  }
                />
              </FormField>
            </div>
          </div>

          {hasSessions ? (
            <SessionPicker
              sessions={parseResponseToExpectedFormat(sessions || [])}
              hasSessions={hasSessions}
              errors={errors}
              index={index}
              control={control}
              register={register}
              setFormValue={setValue}
              trigger={trigger}
            />
          ) : (
            <></>
          )}

          <div className="row">
            <div className="col-6 pr-0">
              <FormField
                label={
                  <>
                    <span>*</span>
                    {t("label.sector")}
                  </>
                }
                classNameLabel="custom-label required"
                controlId={`validationEvent_sector_id${index}`}
              >
                <div style={{ position: "relative" }}>
                  <Controller
                    name={`courtesies.${index}.event_sector_id`}
                    control={control}
                    rules={{ required: "O setor é obrigatório." }}
                    render={({ field }) => (
                      <>
                        {hasSessions && !selectedSessionId ? (
                          <div data-tip data-for={`sector-tooltip-${index}`}>
                            <Select
                              {...field}
                              styles={switchStyles(true)}
                              className="col-12 p-0"
                              onChange={(e) => {
                                field.onChange(e.value);
                                setSelectedSector(e);
                              }}
                              onBlur={field.onBlur}
                              placeholder={t("placeholder.sector")}
                              options={hasSessions ? availableSectors : sectors}
                              value={
                                hasSessions
                                  ? selectedSector
                                  : sectors.find(
                                      (option) => option.value === field.value
                                    )
                              }
                              isDisabled={true}
                              components={{
                                IndicatorSeparator: () => null,
                              }}
                            />
                            <StyledTooltip
                              id={`sector-tooltip-${index}`}
                              place="top"
                              effect="solid"
                              backgroundColor="#2F2E33"
                              className="sector-tooltip"
                            >
                              {t("validation.sectorDisabled")}
                            </StyledTooltip>
                          </div>
                        ) : (
                          <Select
                            {...field}
                            styles={switchStyles(true)}
                            className="col-12 p-0"
                            onChange={(e) => {
                              field.onChange(e.value);
                              setSelectedSector(e);
                            }}
                            onBlur={field.onBlur}
                            placeholder={t("placeholder.sector")}
                            options={hasSessions ? availableSectors : sectors}
                            value={
                              hasSessions
                                ? selectedSector
                                : sectors.find(
                                    (option) => option.value === field.value
                                  )
                            }
                            components={{
                              IndicatorSeparator: () => null,
                            }}
                          />
                        )}
                      </>
                    )}
                  />
                </div>
                {errors?.courtesies?.[index]?.event_sector_id?.message && (
                  <h6 className="mt-1">
                    <small className="text-danger">
                      {t("validation.eventSector")}
                    </small>
                  </h6>
                )}
              </FormField>
            </div>
            <div className="col-6 pl-3">
              <FormField
                label={
                  <>
                    <span>*</span>
                    {t("label.quantity")}
                  </>
                }
                classNameLabel="custom-label required"
                errorMessage={errors?.courtesies?.[index]?.amount?.message}
                controlId={`validationAmount${index}`}
              >
                <Form.Control
                  {...register(`courtesies.${index}.amount`)}
                  name={`courtesies.${index}.amount`}
                  className="custom-input-form"
                  autoComplete="nope"
                  onBlur={(e) => {
                    if (e.target.value < 1) {
                      return (e.target.value = 1);
                    } else if (isNaN(e.target.value)) {
                      return (e.target.value = 1);
                    }
                    return e.target.value;
                  }}
                  type="number"
                  placeholder={t("placeholder.quantity")}
                  isInvalid={errors?.courtesies?.[index]?.amount?.message}
                />
              </FormField>
            </div>
            <div className="col-12">
              <FormField
                label={
                  <>
                    <span>*</span>
                    {t("label.email")}
                  </>
                }
                classNameLabel="custom-label required"
                errorMessage={
                  errors?.courtesies?.[index]?.receiver_email?.message
                }
                controlId={`validationReceiver_email${index}`}
              >
                <Form.Control
                  {...register(`courtesies.${index}.receiver_email`)}
                  autoComplete="nope"
                  className="custom-input-form"
                  type="text"
                  placeholder={t("placeholder.email")}
                  isInvalid={
                    errors?.courtesies?.[index]?.receiver_email?.message
                  }
                />
              </FormField>
            </div>
            <div className="col-12">
              <FormField
                label={t("label.description")}
                classNameLabel="custom-label"
                errorMessage={errors?.courtesies?.[index]?.description?.message}
                controlId={`validationDescription${index}`}
              >
                <Form.Control
                  {...register(`courtesies.${index}.description`)}
                  name={`courtesies.${index}.description`}
                  autoComplete="nope"
                  className="custom-input-form"
                  type="text"
                  placeholder={t("placeholder.description")}
                  isInvalid={errors?.courtesies?.[index]?.description?.message}
                />
              </FormField>
            </div>
            <div className="col-12">
              <div
                className="d-flex align-items-center form-group"
                id="courtesy-switch"
              >
                <ToggleSwitch
                  checked={shouldShowStewardSelector}
                  onColor="#1C70E9"
                  offColor="#D3D2D9"
                  onChange={() => {
                    setShouldShowStewardSelector(!shouldShowStewardSelector);
                    if (shouldShowStewardSelector) {
                      setValue(`courtesies.${index}.steward_id`, null);
                    }
                  }}
                />
                <p className="ml-2">{t("label.syncToPromoter")}</p>
                <ToolTip
                  classes="tooltip-absolute mb-1"
                  icon={<InfoTool />}
                  tooltip={t("label.syncToPromoterTooltip")}
                />
              </div>
              {shouldShowStewardSelector && (
                <>
                  <div className="form-group w-50 promoter-selector">
                    <FormField
                      classNameLabel="custom-label"
                      controlId={`validationSteward_id${index}`}
                    >
                      <Controller
                        name={`courtesies.${index}.steward_id`}
                        control={control}
                        render={({ field }) => (
                          <Select
                            {...field}
                            styles={switchStyles(false)}
                            className="col-12 p-0"
                            onChange={(e) => {
                              field.onChange(e.value);
                            }}
                            onBlur={field.onBlur}
                            placeholder={t("placeholder.syncToPromoter")}
                            options={stewards}
                            value={stewards.find(
                              (option) => option.value === field.value
                            )}
                            components={{
                              IndicatorSeparator: () => null,
                            }}
                          />
                        )}
                      />
                    </FormField>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </Fragment>
  );
};

const CourtesyPositionText = styled.div`
  font-family: Lato;
  font-size: 1rem;
  font-style: normal;
  font-weight: 700;
  line-height: 150%;
  color: ${COLORS.neutralColorDarkD5};
`;

const RemoveButton = styled.button`
  background-color: transparent;
  border: none;
`;

const StyledTooltip = styled(ReactTooltip)`
  &.sector-tooltip {
    color: var(--text-on-contrast-action, #fff) !important;
    padding: var(--spacing-1x, 0.5rem);
    border-radius: var(--border-radius-sm, 0.5rem);
    font-family: Lato !important;
    font-size: 0.75rem !important;
    font-style: normal !important;
    font-weight: 400 !important;
    line-height: 150% !important;
    opacity: 1 !important;
  }
`;

export default FormComponent;
