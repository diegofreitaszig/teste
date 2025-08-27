import { zodResolver } from "@hookform/resolvers/zod";
import { add, sub } from "date-fns";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";

import InputCalendar from "../InputCalendar";
import "./styles.css";

interface Props {
  onDateSelect: (values: {
    startDate: Date | undefined;
    endDate: Date | undefined;
  }) => void;
  defaultValues?: {
    startDate?: Date;
    endDate?: Date;
  };
  min?: Date;
  max?: Date;
}

const DateRangePicker = ({
  onDateSelect,
  defaultValues = undefined,
  min = undefined,
  max = undefined,
}: Props) => {
  const { control, setValue, watch, getValues } = useForm({
    resolver: zodResolver(
      z.object({
        startDate: z.date(),
        endDate: z.date(),
      })
    ),
    defaultValues: {
      startDate: defaultValues?.startDate,
      endDate: defaultValues?.endDate,
    },
  });

  const [endDateCalendarOpen, setEndDateCalendarOpen] = useState(false);

  useEffect(() => {
    if (defaultValues) {
      setValue("startDate", defaultValues.startDate);
      setValue("endDate", defaultValues.endDate);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [defaultValues]);
  const startDate = watch("startDate");
  const endDate = watch("endDate");

  return (
    <form className="dateRangePickerWrapper">
      <InputCalendar
        name="startDate"
        setValue={setValue}
        watch={watch}
        control={control}
        placeholder="Data de início"
        onValueChange={() => {
          setEndDateCalendarOpen(true);
          onDateSelect({
            startDate: getValues("startDate"),
            endDate: getValues("endDate"),
          });
        }}
        calendarOptions={{
          minDate: min,
          maxDate: endDate ? sub(endDate, { days: 1 }) : max,
        }}
        position="left"
        hasIcon
      />

      <InputCalendar
        name="endDate"
        setValue={setValue}
        watch={watch}
        control={control}
        placeholder="Data de término"
        calendarOpenProp={endDateCalendarOpen}
        onValueChange={() => {
          setEndDateCalendarOpen(false);
          onDateSelect({
            startDate: getValues("startDate"),
            endDate: getValues("endDate"),
          });
        }}
        handleOutsideClick={() => setEndDateCalendarOpen(false)}
        calendarOptions={{
          minDate: startDate ? add(startDate, { days: 1 }) : min,
          maxDate: max,
        }}
        position="left"
        hasIcon
      />
    </form>
  );
};

export default DateRangePicker;
