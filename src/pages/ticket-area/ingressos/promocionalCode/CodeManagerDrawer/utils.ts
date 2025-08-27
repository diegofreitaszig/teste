import { PromoCodeFormData, PromoCodeResponse } from "./types";
import { Session } from "services/sessions";

// SUBMIT PARSER
export const getFormattedResponseData = (
  data: PromoCodeFormData,
  eventId: string,
  codeEditId: string | undefined
) => {
  const basicData = {
    code: data.code,
    value: data.discount_value,
    type: data.discount_type === "%" ? 1 : 0,
    start_date: data.start_date,
    end_date: data.end_date,
    amount: data.unlimited ? null : data.amount,
    event_id: eventId,
    id: Number(codeEditId) || undefined,
    bin_list: [], // always clear bin_list
  };

  if (data.binValidation) {
    return {
      ...basicData,
      bin_list: data.bin_codes,
    };
  }

  return basicData;
};

// LOAD PARSER
export const formatResponseToFormData = (
  responseData: PromoCodeResponse,
  hasAdvancedSettings: boolean,
  ticketTypes: { label: string; value: number }[],
  sessions: Session[] | undefined
) => {
  const allSessionsIds = getSessionsIds(sessions || []);
  const allSessionsSelected = checkArraysMatch(
    responseData.sessions || [],
    allSessionsIds
  );

  const allTypesSelected = checkArraysMatch(
    responseData.types || [],
    ticketTypes.map((ticket) => ticket.value)
  );

  const formattedResponse = {
    code: responseData.code.toUpperCase(),
    discount_type: responseData.type === 1 ? "%" : "R$",
    discount_value: responseData.value,
    start_date: new Date(responseData.start_date),
    end_date: new Date(responseData.end_date),
    unlimited: responseData.amount === "backend.unlimited",
    amount:
      responseData.amount === "backend.unlimited" ? null : responseData.amount,
    discountTickets: responseData.types
      ? allTypesSelected
        ? "all"
        : "specific"
      : "",
    types: ticketTypes.filter((ticket) =>
      responseData.types?.includes(ticket.value)
    ),

    ...(!!sessions
      ? {
          sessions: responseData.sessions || [],
          applyDiscountToAllSessions: responseData.sessions
            ? allSessionsSelected
              ? "all"
              : "specific"
            : "",
          applyDiscountToSession: allSessionsSelected
            ? allSessionsIds
            : responseData.sessions || [],
        }
      : {}),
  };

  if (hasAdvancedSettings) {
    const formattedAdvancedResponse = {
      ...formattedResponse,
      binValidation: true,
      bin_codes: responseData.bin_list,
    };

    return formattedAdvancedResponse;
  }

  return formattedResponse;
};

const checkArraysMatch = (
  responseArray: number[],
  allIdsArray: number[]
): boolean => {
  return allIdsArray.every((arrayId) => responseArray.includes(arrayId));
};

export const getSessionsIds = (sessions: Session[]): number[] => {
  return sessions.flatMap((s) =>
    s.sessions.map((innieSession) => innieSession.id)
  );
};
