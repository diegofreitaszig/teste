import New_api from "services/NewApi";

export const deleteSession = async (sessionId: number | number[]) => {
  if (Array.isArray(sessionId)) {
    return New_api.delete(`sessions/batch`, {
      data: { sessionIds: sessionId },
    });
  }
  return New_api.delete(`sessions/${sessionId}`);
};
