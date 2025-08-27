import { isAfter, isBefore, isEqual, differenceInMinutes } from "date-fns";
import { z } from "zod";

export const getSchema = (eventStartDate: Date, eventEndDate: Date) => {
  return z
    .object({
      startTime: z.date({ required_error: "required" }),
      endTime: z.date({ required_error: "required" }),
      endDate: z.date({ required_error: "required" }),
    })
    .refine(
      (data) => {
        return isAfter(data.endDate, data.startTime);
      },
      {
        message: "startDateBeforeEndDate",
        path: ["endDate"],
      }
    )
    .refine(
      (data) => {
        return (
          isAfter(data.startTime, eventStartDate) ||
          isEqual(data.startTime, eventStartDate)
        );
      },
      {
        message: "sessionStartDateBeforeEventStartDate",
        path: ["startDate"],
      }
    )
    .refine(
      (data) => {
        return (
          isBefore(data.endDate, eventEndDate) ||
          isEqual(data.endDate, eventEndDate)
        );
      },
      {
        message: "sessionEndDateBeforeEventEndDate",
        path: ["endDate"],
      }
    )
    .refine(
      (data) => {
        return isAfter(data.endTime, data.startTime);
      },
      {
        message: "endTimeBeforeStartDate",
        path: ["endTime"],
      }
    )
    .refine(
      (data) => {
        const minutesDiff = differenceInMinutes(data.endTime, data.startTime);
        return minutesDiff >= 15;
      },
      {
        message: "sessionDurationLessThan15Minutes",
        path: ["endTime"],
      }
    );
};
