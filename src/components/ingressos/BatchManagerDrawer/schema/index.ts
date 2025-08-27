import * as Yup from "yup";

import { getEventBatchFormSchema } from "./eventBatch";
import { ticketFormSchema } from "./ticketForm";
import { sessionFormSchema } from "./sessions";

export const getFormSchema = (
  hasSessions?: boolean,
  isTicketEditing?: boolean,
  previousLoteData?: { total_sold: number }
) => {
  if (isTicketEditing) {
    return Yup.object().shape({
      tickets: ticketFormSchema,
    });
  }

  return hasSessions
    ? Yup.object().shape({
        sessions: sessionFormSchema,
        eventBatch: getEventBatchFormSchema(previousLoteData),
        tickets: ticketFormSchema,
      })
    : Yup.object().shape({
        eventBatch: getEventBatchFormSchema(previousLoteData),
        tickets: ticketFormSchema,
      });
};
