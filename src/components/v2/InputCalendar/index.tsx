import React, { useState, useMemo, useEffect } from "react";
import cn from "classnames";
import { Control, Controller, UseFormWatch } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { ReactDatePickerProps } from "react-datepicker";

import { DatePicker } from "../DatePicker";
import CalendarIcon from "assets/icons/calendar.svg?react";

import useHandleOutsideClick from "hooks/useHandleOutsideClick";

import { getFormattedDate } from "utils/date-picker";
import { capitalizeFirstWord } from "utils/str-format";

import "./styles.css";

interface InputCalendarProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  name: string;
  label?: string;
  setValue: (
    field: string,
    value: Date,
    options?: { shouldDirty: boolean }
  ) => void;
  control: Control<any>;
  watch: UseFormWatch<any>;
  error?: string;
  handleOutsideClick?: () => void;
  onValueChange?: (value: Date) => void;
  calendarOpenProp?: boolean;
  calendarOptions?: Omit<ReactDatePickerProps, "highlightDates" | "onChange">;
  position?: "left" | "right";
  hasIcon?: boolean;
  isRequired?: boolean;
  switchOnMobile?: boolean;
}

const InputCalendar: React.FC<InputCalendarProps> = ({
  control,
  name,
  label,
  setValue,
  watch,
  error,
  onValueChange,
  calendarOptions,
  handleOutsideClick,
  isRequired = false,
  position = "right",
  calendarOpenProp = false,
  hasIcon = false,
  defaultValue,
  switchOnMobile = false,
  ...props
}) => {
  const {
    i18n: { language },
  } = useTranslation();

  const [calendarOpen, setCalendarOpen] = useState(calendarOpenProp);

  useEffect(() => {
    setCalendarOpen(calendarOpenProp);
  }, [calendarOpenProp]);

  const watchValue = watch(name);

  const displayedValue = useMemo(
    () => (watchValue ? getFormattedDate(new Date(watchValue), language) : ""),
    [watchValue, language]
  );

  const ref = useHandleOutsideClick(() => {
    setCalendarOpen(false);
    handleOutsideClick && handleOutsideClick();
  });

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <div className="custom-input-calendar" ref={ref}>
          <button
            type="button"
            className="custom-input"
            onClick={() => setCalendarOpen((prev) => !prev)}
          >
            {label && (
              <label htmlFor={name}>
                {isRequired && <span>*</span>}
                {label}
              </label>
            )}
            {hasIcon && (
              <CalendarIcon
                className={cn("input-calendar-with-icon", {
                  "input-calendar-with-icon--label": !!label,
                })}
              />
            )}
            <input
              type="text"
              readOnly
              name={hiddenCalendarFieldName}
              id={hiddenCalendarFieldName}
              value={displayedValue}
              className={cn({
                "calendar-input--with-icon": hasIcon,
                "calendar-input--with-error": error,
              })}
              {...props}
            />
          </button>

          <input
            type="text"
            className="custom-input-calendar-hidden"
            readOnly
            name={name}
            id={name}
            {...field}
          />

          <DatePicker
            isOpen={calendarOpen}
            onChange={(date) => {
              setValue(name, date, { shouldDirty: true });
              setCalendarOpen(false);
              onValueChange && onValueChange(date);
            }}
            className={cn("custom-input-calendar-position", {
              "custom-input-calendar-left": position === "left",
              "custom-input-calendar-position-label": !!label,
              "custom-input-calendar-switch-on-mobile": switchOnMobile,
            })}
            {...calendarOptions}
          />
          {error && (
            <span className="custom-input-message">
              {capitalizeFirstWord(error)}
            </span>
          )}
        </div>
      )}
    />
  );
};

const hiddenCalendarFieldName = "hidden-calendar-field";

export default InputCalendar;
