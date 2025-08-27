import React, { useMemo } from "react";
import cn from "classnames";
import ReactDatePicker, { ReactDatePickerProps } from "react-datepicker";
import { useTranslation } from "react-i18next";

import { datepickerHelper } from "utils/date-picker";

import ChevLeft from "../../../assets/icons/chevron_left.svg?react";
import ChevRight from "../../../assets/icons/chevron_right.svg?react";
import { Container } from "./styles";

interface Props extends Omit<ReactDatePickerProps, "onChange"> {
  onChange: (date: Date) => void;
  className?: string;
  isOpen?: boolean;
  highlightDates?: Date[];
}

export function DatePicker({
  onChange,
  className,
  isOpen = false,
  highlightDates = [],
  ...props
}: Props) {
  const {
    t,
    i18n: { language },
  } = useTranslation();

  const {
    hourFormat,
    locale,
    dateFormat: timeFormat,
  } = useMemo(
    () => datepickerHelper(language as "en-US" | "es-ES" | "pt-BR", false),
    [language]
  );

  return (
    isOpen && (
      <Container className={cn(className)}>
        <ReactDatePicker
          id="date-picker-component"
          inline
          formatWeekDay={(day) => day.charAt(0)}
          timeCaption={t("components:datepicker.timeCaption")}
          locale={locale}
          timeFormat={hourFormat}
          dateFormat={timeFormat}
          
          onChange={onChange}
          renderCustomHeader={({ date, decreaseMonth, increaseMonth }) => (
            <div className="d-flex justify-content-between align-items-center datepicker-custom-header">
              <ChevLeft aria-label="Previous Month" onClick={decreaseMonth} />

              <div className="react-datepicker__current-month">
                {date?.toLocaleString(locale?.code ?? "pt-BR", { month: "long" })}{" "}
                {date?.getFullYear()}
              </div>

              <ChevRight aria-label="Next Month" onClick={increaseMonth} />
            </div>
          )}
          highlightDates={[
            {
              "highlight-day": highlightDates,
            },
          ]}
          includeDates={highlightDates.length ? highlightDates : undefined}
          {...props}
        />
      </Container>
    )
  );
}
