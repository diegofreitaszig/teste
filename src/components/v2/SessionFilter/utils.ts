import { Session } from "services/sessions";

export const parseResponseToExpectedFormat = (sessions: Session[]) => {
  return sessions.map((session) => ({
    day: session.day.split("T")[0],
    sessions: session.sessions.map((s) => ({
      id: s.id,
      startTime: s.startTime.split("T")[1].split(":").slice(0, 2).join(":"),
      endTime: s.endTime.split("T")[1].split(":").slice(0, 2).join(":"),
    })),
  }));
};
