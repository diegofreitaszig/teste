import financialApi from "services/BorderoApi";

export const fetchDeductions = async (
  eventId,
  dateParams,
  sessionIds = [],
  isAllSessions = false
) => {
  let params = {
    sessionsIds: sessionIds,
  };

  if (isAllSessions) {
    params.allSessions = true;
  }
  const response = await financialApi
    .get(`/bordero/deductions?eventId=${eventId}${dateParams}`, { params })
    .then((res) => res.data);
  return response;
};

export const fetchTransfers = async (
  eventId,
  dateParams,
  sessionIds = [],
  isAllSessions = false
) => {
  let params = {
    sessionsIds: sessionIds,
  };

  if (isAllSessions) {
    params.allSessions = true;
  }
  const response = await financialApi
    .get(`/bordero/transfers?eventId=${eventId}${dateParams}`, { params })
    .then((res) => res.data);
  return response;
};

export const fetchSales = async (
  eventId,
  dateParams,
  sessionIds = [],
  isAllSessions = false
) => {
  let params = {};
  if (sessionIds.length) {
    params.sessionsIds = sessionIds;
  }
  if (isAllSessions) {
    params.allSessions = true;
  }

  const response = await financialApi
    .get(`/bordero/sales?eventId=${eventId}${dateParams}`, { params })
    .then((res) => res.data);
  return response;
};
