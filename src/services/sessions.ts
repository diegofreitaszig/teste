import New_api from "./NewApi";

export interface Session {
  day: string; // in full date format "2025-02-27T13:45:00.000-03:00"
  sessions: {
    LotQty: number;
    endTime: string; // in full date format "2025-02-27T13:45:00.000-03:00"
    startTime: string; // in full date format "2025-02-27T13:45:00.000-03:00"
    id: number;
    ticketTypeQty: number;
  }[];
}

export const getSessions = async (event_id: string): Promise<Session[]> => {
  try {
    return New_api.get(`sessions/grouped?event_id=${event_id}`).then((res) => {
      return res.data;
    });
  } catch {
    return [];
  }
};
