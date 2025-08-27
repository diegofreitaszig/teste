/* eslint-disable react-hooks/exhaustive-deps */

import { zodResolver } from "@hookform/resolvers/zod";
import { DatePicker } from "components/datepicker";
import { useDialog } from "components/dialogModal";
import { add, endOfDay, isSameDay, startOfDay, sub } from "date-fns";
import { EventSession } from "pages/common-area/events/event-create/types";
import React, { useEffect, useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

import { formatDate, LanguageOptions } from "utils/date-helper";
import Info from "../../../../../../../../assets/icons/info-red.svg?react";
import { timeToNumeric } from "../../helpers";
import { SectorsLotsContainer } from "./components/sectors-lots-container";
import { getSchema } from "./schema";
import { Btn, Container } from "./styles";
import "./styles.css";
import { SessionDrawerProps, SessionFormData } from "./types";
import { Spinner } from "react-bootstrap";
import Drawer from "components/v2/Drawer";

export const SessionsDrawer = ({
  dates,
  isOpen,
  ticketData: data,
  onSave,
  onDelete,
  onClose,
  isFreshNewSession,
  handleClose: close,
}: SessionDrawerProps) => {
  const [state, setState] = useState<EventSession>(undefined);

  const { t } = useTranslation("events", {
    keyPrefix: "createEvent.daysSessions.drawer",
  });
  const [shouldReplicate, setShouldReplicate] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [
    isReplicatedSessionsOutSideEventRange,
    setIsReplicatedSessionsOutSideEventRange,
  ] = useState(false);
  const areAllTicketsSelected = useMemo(() => {
    return state?.sectors.every((sector) =>
      sector.lots.every((lot) =>
        lot.ticketTypes.every((ticketType) => ticketType.isSelected)
      )
    );
  }, [state?.sectors]);

  const schema = getSchema(dates?.minDate, dates?.maxDate);
  const {
    handleSubmit,
    formState: { errors },
    watch,
    control,
    setValue,
    getValues,
    reset: resetForm,
  } = useForm<SessionFormData>({
    resolver: zodResolver(schema),
    mode: "onTouched",
  });
  const startTime = watch("startTime");
  const endTime = watch("endTime");
  const endDate = watch("endDate");
  useEffect(() => {
    if (data && !isFreshNewSession) {
      setValue("startTime", data.startDate);
      setValue("endTime", data.endDate);
      setValue("endDate", data.endDate);
    }
  }, [data, isFreshNewSession]);

  useEffect(() => {
    if (shouldReplicate) {
      const isSessionStartHourBeforeEventStartHour =
        timeToNumeric(getValues("startTime")) < timeToNumeric(dates?.minDate);
      const isSessionEndHourAfterEventEndHour =
        timeToNumeric(getValues("endTime")) > timeToNumeric(dates?.maxDate);
      const isEndDateDifferentFromStartDate = !isSameDay(
        getValues("endDate"),
        getValues("startTime")
      );
      if (
        isSessionStartHourBeforeEventStartHour ||
        isSessionEndHourAfterEventEndHour ||
        isEndDateDifferentFromStartDate
      ) {
        setIsReplicatedSessionsOutSideEventRange(true);
      } else {
        setIsReplicatedSessionsOutSideEventRange(false);
      }
    } else {
      setIsReplicatedSessionsOutSideEventRange(false);
    }
  }, [
    shouldReplicate,
    startTime,
    endTime,
    endDate,
    dates?.minDate,
    dates?.maxDate,
  ]);

  const {
    i18n: { language },
  } = useTranslation();

  useEffect(() => {
    if (data) {
      setState(data);
    }
    // eslint-disable-next-line
  }, [isOpen]);

  const reset = () => {
    setState(undefined);
    setShouldReplicate(false);
    setHasChanges(false);
    setIsReplicatedSessionsOutSideEventRange(false);
    resetForm();
  };

  const dialog = useDialog();

  const handleClose = () => {
    if (hasChanges) {
      dialog({
        zIndex: 102,
        status: "warn",
        showCancelButton: true,
        title: t("unsavedChanges"),
        description: t("unsavedChangesDescription"),
        confirmButtonText: t("continueWithoutSaving"),
        onConfirm: () => {
          onClose && onClose();
          close();
          reset();
        },
        confirmButtonStyle: {
          fontWeight: "bold",
        },
        cancelButtonStyle: {
          fontWeight: "bold",
        },
      });
    } else {
      onClose && onClose();
      close();
      reset();
    }
  };

  const handleDelete = async () => {
    if (onDelete) {
      setIsDeleting(true);
      try {
        await onDelete(state.id);
        close();
        reset();
      } catch (error) {
        console.log(" error:", error);
      } finally {
        setIsDeleting(false);
      }
    }
  };

  const onSubmit = async (data: SessionFormData) => {
    if (onSave) {
      setIsLoading(true);
      try {
        const success = await onSave(
          { ...state, startDate: data.startTime, endDate: data.endTime },
          shouldReplicate
        );
        if (success) {
          close();
          reset();
        }
      } catch (error) {
        console.log(" error:", error);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const minTimeStart = useMemo(() => {
    return isSameDay(dates?.minDate, dates?.day)
      ? dates?.minDate
      : startOfDay(dates?.day);
  }, [dates?.minDate, dates?.day]);

  const maxTimeStart = useMemo(() => {
    return isSameDay(
      getValues("startTime") ?? getValues("endTime"),
      getValues("endTime")
    )
      ? sub(getValues("endTime"), { minutes: 15 })
      : isSameDay(dates?.maxDate, dates?.day)
      ? sub(dates?.maxDate, { minutes: 15 })
      : endOfDay(dates?.day);
  }, [startTime, endTime, dates?.maxDate, dates?.day]);

  const minTimeEnd = useMemo(() => {
    const currentEndDate = endDate;
    if (!currentEndDate && !startTime) {
      return isSameDay(dates?.minDate, dates?.day)
        ? add(dates?.minDate, { minutes: 15 })
        : startOfDay(dates?.minDate);
    }
    if (startTime && !currentEndDate) {
      return isSameDay(startTime, dates?.minDate)
        ? add(startTime, { minutes: 15 })
        : startOfDay(dates?.minDate);
    }
    if (currentEndDate && startTime) {
      return isSameDay(startTime, currentEndDate)
        ? add(startTime, { minutes: 15 })
        : startOfDay(currentEndDate);
    }
    if (
      dates?.minDate &&
      isSameDay(currentEndDate, dates.minDate) &&
      !isSameDay(startTime, currentEndDate)
    ) {
      return add(dates.minDate, { minutes: 15 });
    }
    return startOfDay(currentEndDate);
  }, [startTime, endTime, dates?.minDate, endDate]);

  const maxTimeEnd = useMemo(() => {
    let maxTimeEnd = undefined as Date | undefined;
    if (isSameDay(getValues("endDate"), dates?.maxDate)) {
      maxTimeEnd = dates?.maxDate;
    } else if (isSameDay(dates?.day, dates?.maxDate)) {
      maxTimeEnd = dates?.maxDate;
    } else {
      maxTimeEnd = endOfDay(getValues("endDate") ?? dates?.day);
    }
    return maxTimeEnd;
  }, [startTime, endDate, dates?.maxDate]);

  const isButtonDisabled = !hasChanges || isReplicatedSessionsOutSideEventRange;

  return (
    <Drawer
      open={isOpen}
      onClose={handleClose}
      header={data?.id ? t("addSession") : t("editSession")}
    >
      {state && (
        <Container>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="session-drawer-content"
            id="session-form"
          >
            <div className="session-create-description">
              {t("configureSession")}{" "}
              <b>
                {formatDate(
                  state?.startDate,
                  language as LanguageOptions,
                  true
                )}
              </b>
            </div>
            <div className="drawer-session-time">
              <h2>{t("sessionTime")}</h2>
              <div className="session-drawer-inputs">
                <div className="session-drawer-time">
                  <div>
                    <Controller
                      control={control}
                      name="startTime"
                      render={({ field }) => (
                        <DatePicker
                          showTimeSelect
                          onlyTime
                          label={t("startTime")}
                          minDate={dates?.minDate}
                          maxDate={dates?.maxDate}
                          minTime={minTimeStart}
                          maxTime={maxTimeStart}
                          {...field}
                          onChange={(date: Date) => {
                            const startDateExists = getValues("startTime");
                            if (startDateExists) {
                              setValue("startTime", date);
                            } else {
                              const newDate = new Date(dates.day);
                              newDate.setHours(date.getHours());
                              newDate.setMinutes(date.getMinutes());
                              newDate.setSeconds(date.getSeconds());
                              setValue("startTime", newDate);
                            }
                            setHasChanges(true);
                          }}
                          error={errors.startTime?.message}
                          placeholder="00:00"
                        />
                      )}
                    />
                  </div>
                  <div>
                    <Controller
                      control={control}
                      name="endTime"
                      render={({ field }) => (
                        <DatePicker
                          showTimeSelect
                          onlyTime
                          label={t("endTime")}
                          minDate={dates?.minDate}
                          maxDate={dates?.maxDate}
                          minTime={minTimeEnd}
                          maxTime={maxTimeEnd}
                          {...field}
                          onChange={(date: Date) => {
                            const endDateExists = getValues("endDate");

                            if (endDateExists) {
                              const newDate = new Date(endDateExists);
                              newDate.setHours(date.getHours());
                              newDate.setMinutes(date.getMinutes());
                              newDate.setSeconds(date.getSeconds());
                              setValue("endTime", newDate);
                            } else {
                              const newDate = new Date(dates.day);
                              newDate.setHours(date.getHours());
                              newDate.setMinutes(date.getMinutes());
                              newDate.setSeconds(date.getSeconds());
                              setValue("endTime", newDate);
                            }

                            setHasChanges(true);
                          }}
                          error={errors.endTime?.message}
                          placeholder="00:00"
                        />
                      )}
                    />
                  </div>
                </div>
                {isReplicatedSessionsOutSideEventRange && (
                  <div className="col-12 mt-2">
                    <div className="error-event-range-container">
                      <div className="error-event-range">
                        <div className="error-event-range-title">
                          <Info />
                          {t("sessionReplicateError")}
                        </div>
                        <div className="error-event-range-description">
                          {t("sessionReplicateErrorDescription")}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                <div className="session-drawer-datepicker">
                  <Controller
                    control={control}
                    name="endDate"
                    render={({ field }) => (
                      <DatePicker
                        iconType="calendar"
                        minDate={dates?.minDate}
                        maxDate={dates?.maxDate}
                        leftIcon
                        label={t("endDate")}
                        {...field}
                        onChange={(date: Date) => {
                          const time = getValues("endTime");
                          if (time) {
                            const newDate = new Date(time);
                            newDate.setDate(date.getDate());
                            newDate.setMonth(date.getMonth());
                            newDate.setFullYear(date.getFullYear());
                            field.onChange(newDate);
                            setValue("endTime", newDate);
                          } else {
                            field.onChange(endOfDay(date));
                          }
                          setHasChanges(true);
                        }}
                        error={errors.endDate?.message}
                        placeholder={t("sessionEndPlaceholder")}
                      />
                    )}
                  />
                </div>
              </div>
              <hr className="hr my-4" />
              <div>
                <h2>{t("tickets")}</h2>
                <div className="select-all">
                  <p>
                    {state.amount} {t("ticketsForSale")}
                  </p>
                  <div>
                    <label>{t("selectAll")}</label>
                    <input
                      className="input-checkbox"
                      type="checkbox"
                      checked={areAllTicketsSelected}
                      onChange={(e) => {
                        setHasChanges(true);
                        if (e.target.checked) {
                          const amount = state.sectors.reduce((acc, sec) => {
                            const lotAmount = sec.lots.reduce(
                              (accLot, curLot) => (accLot += curLot.amount),
                              0
                            );

                            return acc + lotAmount;
                          }, 0);
                          setState((prev) => ({
                            ...prev,
                            amount,
                            sectors: prev.sectors.map((sec) => ({
                              ...sec,
                              lots: sec.lots.map((lot) => ({
                                ...lot,
                                ticketTypes: lot.ticketTypes.map((tt) => ({
                                  ...tt,
                                  isSelected: true,
                                })),
                              })),
                            })),
                          }));
                        } else {
                          setState((prev) => ({
                            ...prev,
                            amount: 0,
                            sectors: prev.sectors.map((sec) => ({
                              ...sec,
                              lots: sec.lots.map((lot) => ({
                                ...lot,
                                ticketTypes: lot.ticketTypes.map((tt) => ({
                                  ...tt,
                                  isSelected: false,
                                })),
                              })),
                            })),
                          }));
                        }
                      }}
                    />
                  </div>
                </div>
              </div>
              <div id="drawer-tickets-content">
                {state?.sectors.length > 0 &&
                  state.sectors.map((sector, i) => {
                    const lotAmount = sector.lots.reduce(
                      (accLot, curLot) => curLot.amount + accLot,
                      0
                    );
                    return (
                      <SectorsLotsContainer
                        key={i}
                        lots={sector.lots}
                        sectorAmount={lotAmount}
                        sectorName={sector.name}
                        onClick={({ ticketTypeId, lotId, isSelected }) => {
                          setHasChanges(true);
                          const updatedSectors = state.sectors.map(
                            (updatedSector) => {
                              return {
                                ...updatedSector,
                                lots: updatedSector.lots.map((lot) => {
                                  return {
                                    ...lot,
                                    ticketTypes: lot.ticketTypes.map(
                                      (ticket) => {
                                        if (
                                          ticket.id === ticketTypeId &&
                                          lot.id === lotId &&
                                          updatedSector.id === sector.id
                                        ) {
                                          return {
                                            ...ticket,
                                            isSelected,
                                          };
                                        }
                                        return ticket;
                                      }
                                    ),
                                  };
                                }),
                              };
                            }
                          );
                          const amount = updatedSectors.reduce((acc, cur) => {
                            cur.lots.forEach((lot) => {
                              const lotHasSelected = lot.ticketTypes.some(
                                (tt) => tt.isSelected
                              );
                              if (lotHasSelected) {
                                acc += lot.amount;
                              }
                            });
                            return acc;
                          }, 0);
                          setHasChanges(true);
                          setState({
                            ...state,
                            sectors: updatedSectors,
                            amount,
                          });
                        }}
                      />
                    );
                  })}
              </div>
            </div>
          </form>
          <div className="session-drawer-footer">
            <div className="check-container">
              {isFreshNewSession && (
                <>
                  <input
                    type="checkbox"
                    className="input-checkbox"
                    onChange={() => {
                      setShouldReplicate(!shouldReplicate);
                      setHasChanges(true);
                    }}
                    checked={shouldReplicate}
                  />
                  <p>{t("replicateSession")}</p>
                </>
              )}
            </div>
            <div className="btn-container">
              {onDelete && (
                <Btn
                  style={{ background: "#F53C5A", minWidth: "82px" }}
                  onClick={() => {
                    dialog({
                      zIndex: 101,
                      status: "warn",
                      title: t("deleteSession"),
                      description: t("deleteSessionDescription"),
                      cancelButtonText: t("cancel"),
                      confirmButtonText: t("deleteSession"),
                      onConfirm: () => {
                        handleDelete();
                      },
                    });
                  }}
                >
                  {isDeleting ? (
                    <Spinner animation="border" variant="light" size="sm" />
                  ) : (
                    t("delete")
                  )}
                </Btn>
              )}

              <Btn
                style={{
                  background: isButtonDisabled ? "#525059" : "#1C70E9",
                  cursor: isButtonDisabled ? "not-allowed" : "pointer",
                  minWidth: "80px",
                }}
                disabled={isButtonDisabled}
                type="submit"
                form="session-form"
              >
                {isLoading ? (
                  <Spinner animation="border" variant="light" size="sm" />
                ) : (
                  t("save")
                )}
              </Btn>
            </div>
          </div>
        </Container>
      )}
    </Drawer>
  );
};
