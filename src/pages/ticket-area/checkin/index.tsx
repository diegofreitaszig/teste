import React, { useEffect, useState } from "react";
import cn from "classnames";

import PageHeader from "components/v2/PageHeader";
import { useCurrencyEventContext } from "contexts/currency-event-context";
import CheckinTable from "./checkinTable";
import New_api from "services/NewApi";
import SessionFilter from "components/v2/SessionFilter";
import { parseResponseToExpectedFormat } from "components/v2/SessionFilter/utils";

import "./styles.css";

export default function Checkin() {
  const { eventId, eventVersion } = useCurrencyEventContext();
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [selectedSessions, setSelectedSessions] = useState([]);

  const getSessions = async () => {
    const res = await New_api.get(`sessions/grouped?event_id=${eventId}`);
    setSessions(res.data);
  };

  const fetchData = async () => {
    const params = {
      session_ids: selectedSessions,
    };
    const checkins = await New_api.get(`tickets/${eventId}/checkins`, {
      params,
    });
    const formattedData = checkins.data.map((item) => ({
      ...item,
      id: item.id || Math.random().toString(36).substring(2, 11),
    }));

    setData(formattedData);
  };

  const isEmpty = data.length === 0 && selectedSessions.length === 0;

  useEffect(() => {
    if (!eventId) return;

    setIsLoading(true);
    const promises = [fetchData()];
    if (eventVersion === 2) promises.push(getSessions());

    Promise.all(promises).finally(() => setIsLoading(false));
    // eslint-disable-next-line
  }, [eventId, eventVersion]);

  useEffect(() => {
    if (!eventId) return;

    setIsLoading(true);
    fetchData().finally(() => setIsLoading(false));
    // eslint-disable-next-line
  }, [selectedSessions, eventId]);

  return (
    <>
      <PageHeader
        title="Relatório de acessos"
        subtitle="Detalhamento dos dados de validação de ingressos."
        className="bg-white"
      />

      <div
        className={cn("checkin-wrapper", {
          "checkin-wrapper-no-sessions": eventVersion !== 2,
        })}
      >
        {eventVersion === 2 && !isEmpty ? (
          <SessionFilter
            wrapperClassName="checkin-session-filter"
            filterSessions={(sessionIds) => {
              setSelectedSessions(sessionIds);
            }}
            sessions={parseResponseToExpectedFormat(sessions)}
            defaultSelected={selectedSessions}
            size="small"
          />
        ) : (
          <></>
        )}

        <CheckinTable
          hasSessions={eventVersion === 2}
          eventId={eventId}
          isLoading={isLoading}
          data={data}
          isEmpty={isEmpty}
        />
      </div>
    </>
  );
}
