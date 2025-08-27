import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

import FormField from "components/FormField";
import { DatePicker } from "components/v2/DatePicker";
import SessionPickerOverlay from "../../../../../../components/v2/SessionPickerOverlay";

import useHandleOutsideClick from "hooks/useHandleOutsideClick";

import CalendarTime from "assets/icons/calendarTime.svg?react";

import "./styles.css";

const SessionPicker = ({
  hasSessions,
  errors,
  setFormValue,
  trigger,
  index,
  sessions,
}) => {
  const { control, setValue } = useForm();

  const {
    t,
    i18n: { language },
  } = useTranslation("tickets", {
    keyPrefix: "courtesies.modalForm",
  });

  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);

  const [isSessionPickerOpen, setIsSessionPickerOpen] = useState(false);
  const [selectedSession, setSelectedSession] = useState(null);

  useEffect(() => {
    if (selectedDate && selectedSession) {
      setFormValue(`courtesies.${index}.session_id`, selectedSession.id);
      trigger(`courtesies.${index}.session_id`);
    } else {
      setFormValue(`courtesies.${index}.session_id`, null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedDate, selectedSession, index, setFormValue]);

  const onDateChange = (date) => {
    setSelectedSession(null);

    const selectedDate = new Date(date).toISOString().split("T")[0];
    setSelectedDate(sessions.find((session) => session.day === selectedDate));

    setIsSessionPickerOpen(true);
  };

  useEffect(() => {
    if (selectedDate) {
      const [year, month, day] = selectedDate.day.split("-").map(Number);
      const date = new Date(year, month - 1, day);

      const weekday =
        new Intl.DateTimeFormat(language, {
          weekday: "long",
        })
          .format(date)
          .charAt(0)
          .toUpperCase() +
        new Intl.DateTimeFormat(language, {
          weekday: "long",
        })
          .format(date)
          .slice(1)
          .toLowerCase();

      const monthName = new Intl.DateTimeFormat(language, {
        month: "long",
      }).format(date);

      const connector = language === "en-US" ? "of" : "de";

      const formattedDate = `${weekday}, ${day} ${connector} ${monthName} ${connector} ${year}`;

      const sessionTime = selectedSession
        ? `${selectedSession.startTime} - ${selectedSession.endTime}`
        : "";

      const fullDateTime = sessionTime
        ? `${formattedDate} | ${sessionTime}`
        : formattedDate;

      setValue("courtesy-session", fullDateTime);
    } else {
      setValue("courtesy-session", "");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedDate, selectedSession, language]);

  const ref = useHandleOutsideClick(() => {
    if (!selectedDate || !selectedSession) {
      setSelectedDate(null);
      setSelectedSession(null);
    }

    setIsCalendarOpen(false);
    setIsSessionPickerOpen(false);
  });

  const onSessionSelect = (session) => {
    setSelectedSession(session);
    setIsCalendarOpen(false);
    setIsSessionPickerOpen(false);
  };

  const onSessionInputClick = () => {
    if (!selectedDate && !selectedSession) {
      setSelectedDate(null);
      setSelectedSession(null);
    }
    setIsCalendarOpen(true);
  };

  return hasSessions ? (
    <div className="row">
      <div className="col-12">
        <FormField
          label={
            <>
              <span>*</span>
              {t("label.session")}
            </>
          }
          classNameLabel="custom-label required"
          controlId={`validationAttendee_name${index}`}
        >
          <Controller
            name="courtesy-session"
            control={control}
            render={({ field }) => {
              return (
                <div className="session-picker-input-wrapper" ref={ref}>
                  <CalendarTime className="calendar-icon" />
                  <input
                    className="custom-input-form form-control with-icon"
                    type="text"
                    id={`validationAttendee_name${index}`}
                    onFocus={onSessionInputClick}
                    placeholder={t("placeholder.session")}
                    readOnly
                    required
                    data-testid="courtesy-session_id-input"
                    {...field}
                  ></input>

                  <div className="desktop">
                    <DatePicker
                      isOpen={isCalendarOpen}
                      onChange={onDateChange}
                      className="date-picker-position"
                      highlightDates={sessions.map((session) => {
                        const [year, month, day] = session.day
                          .split("-")
                          .map(Number);
                        return new Date(year, month - 1, day);
                      })}
                    />

                    <SessionPickerOverlay
                      isOpen={isSessionPickerOpen && selectedDate}
                      className="session-picker-position"
                      onSessionSelect={onSessionSelect}
                      selectedDate={selectedDate}
                    />
                  </div>

                  <div className="mobile">
                    <DatePicker
                      isOpen={isCalendarOpen}
                      onChange={(date) => {
                        onDateChange(date);
                        setIsCalendarOpen(false);
                      }}
                      highlightDates={sessions.map((session) => {
                        const [year, month, day] = session.day
                          .split("-")
                          .map(Number);
                        return new Date(year, month - 1, day);
                      })}
                    />

                    <SessionPickerOverlay
                      isOpen={isSessionPickerOpen && selectedDate}
                      className="session-picker-position"
                      onSessionSelect={onSessionSelect}
                      selectedDate={selectedDate}
                    />
                  </div>

                  {errors?.courtesies?.[index]?.session_id?.message && (
                    <h6 className="text-danger ml-2 mt-1">
                      <small>
                        {errors?.courtesies?.[index]?.session_id?.message}
                      </small>
                    </h6>
                  )}
                </div>
              );
            }}
          />
        </FormField>
      </div>
    </div>
  ) : (
    <></>
  );
};

export default SessionPicker;
