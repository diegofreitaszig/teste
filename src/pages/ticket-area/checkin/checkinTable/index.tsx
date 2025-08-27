import React, { useEffect, useState } from "react";
import { useHistory } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { loadSessionsByTicketType } from "components/ingressos/helpers";
import {
  TicketSessionsDrawerProvider,
  useTicketSessionsDrawer,
} from "components/ingressos/SessionsDrawer";
import {
  NewTable,
  NewTableData,
  NewTableRow,
  Column,
} from "components/newTable";

import Checkbox from "./Checkbox";

import "./style.css";

interface CheckinTableProps {
  hasSessions: boolean;
  eventId: string;
  isLoading: boolean;
  data: any[];
  isEmpty: boolean;
}

const CheckinTableComponent = ({
  hasSessions,
  eventId,
  isLoading,
  data,
  isEmpty,
}) => {
  const { t } = useTranslation();

  const [headerChecked, setHeaderChecked] = useState(CHECKBOX_STATES.Checked);
  const [rowCheckboxes, setRowCheckboxes] = useState({});

  const history = useHistory();
  const drawer = useTicketSessionsDrawer();
  const handleLoadSessions = async (ticketTypeId: number, name: string) => {
    drawer({
      loading: true,
    });
    const data = await loadSessionsByTicketType(ticketTypeId);

    drawer({
      data: data.map((sessionDate) => ({
        date: new Date(sessionDate.day),
        sessions: sessionDate.sessions.map((session) => ({
          id: session.id,
          startTime: new Date(session.startTime),
          endTime: new Date(session.endTime),
          linkedLotsAmount: session.LotQty,
          linkedTicketsAmount: session.ticketTypeQty,
        })),
      })),
      name,
      type: "ticket",
      onClick: (session) => {
        history.push(
          `/tickets/new-event-edit/dates/evento?event_id=${eventId}&position=1`,
          { sessionId: session.id }
        );
      },
    });
  };

  useEffect(() => {
    // Initialize checkbox states for each row as checked
    const initialCheckboxes = {};
    data.forEach((item) => {
      initialCheckboxes[item.id] = true; // Changed to true to start checked
    });
    setRowCheckboxes(initialCheckboxes);
    setHeaderChecked(CHECKBOX_STATES.Checked); // Set header as checked initially
  }, [data]);

  const handleHeaderChange = () => {
    let updatedChecked;

    if (headerChecked === CHECKBOX_STATES.Checked) {
      updatedChecked = CHECKBOX_STATES.Empty;
    } else if (headerChecked === CHECKBOX_STATES.Empty) {
      updatedChecked = CHECKBOX_STATES.Checked;
    } else if (headerChecked === CHECKBOX_STATES.Indeterminate) {
      updatedChecked = CHECKBOX_STATES.Checked;
    }

    setHeaderChecked(updatedChecked);

    // Update all row checkboxes based on header state
    const newRowCheckboxes = {};
    data.forEach((item) => {
      newRowCheckboxes[item.id] = updatedChecked === CHECKBOX_STATES.Checked;
    });
    setRowCheckboxes(newRowCheckboxes);
  };

  const handleRowCheckboxChange = (itemId) => {
    // First update the row checkbox state
    const newRowCheckboxes = {
      ...rowCheckboxes,
      [itemId]: !rowCheckboxes[itemId],
    };
    setRowCheckboxes(newRowCheckboxes);

    // Then calculate the header state based on the updated row states
    const checkedCount = Object.values(newRowCheckboxes).filter(Boolean).length;
    const totalRows = data.length;

    if (checkedCount === totalRows) {
      setHeaderChecked(CHECKBOX_STATES.Checked);
    } else if (checkedCount === 0) {
      setHeaderChecked(CHECKBOX_STATES.Empty);
    } else {
      setHeaderChecked(CHECKBOX_STATES.Indeterminate);
    }
  };

  const COLUMNS: Column[] = [
    {
      name: "",
      sorted: <Checkbox value={headerChecked} onChange={handleHeaderChange} />,
      textAlign: "center",
      width: "50px",
    },
    ...(hasSessions
      ? [
          {
            name: "Sessões",
            textAlign: "left" as const,
            width: "20%",
            className: "checkin-table-header-text",
          },
        ]
      : []),
    {
      name: "Setor",
      textAlign: "left",
      width: hasSessions ? "20%" : "25%",
      className: "checkin-table-header-text",
    },
    {
      name: "Ingresso",
      textAlign: "left",
      width: hasSessions ? "20%" : "30%",
      className: "checkin-table-header-text",
    },
    {
      name: "Lote",
      textAlign: "left",
      width: "20%",
      className: "checkin-table-header-text",
    },
    {
      name: "validados / vendidos",
      textAlign: "right",
      width: hasSessions ? "15%" : "20%",
      className: "checkin-table-header-text text-right",
    },
  ];

  const totalConsumed = data.reduce(
    (acc, item) => (rowCheckboxes[item.id] ? acc + item.consumed : acc),
    0
  );

  const totalSold = data.reduce(
    (acc, item) => (rowCheckboxes[item.id] ? acc + item.qtySold : acc),
    0
  );

  return (
    <NewTable
      className="checkin-table"
      columns={COLUMNS}
      isLoading={isLoading}
      tableFooter={
        <div className="text-right">
          <p id="total-footer">TOTAL</p>
          <p id="footer-total-text">
            {totalConsumed} / {totalSold}
          </p>
        </div>
      }
      isEmpty={isEmpty}
      emptyFilteredWarning={t("tickets:checkin.emptyTable.emptyFiltered")}
      empty={{
        text: t("tickets:checkin.emptyTable.text"),
      }}
      rows={
        data.length
          ? data.map((item) => (
              <NewTableRow
                key={item.id}
                onClick={() => handleRowCheckboxChange(item.id)}
                className="cursor-pointer checkin-table-row"
                textAlign="left"
                dataTestId="checkin-table-row"
                checked={rowCheckboxes[item.id]}
              >
                <NewTableData textAlign="center" width="5%">
                  <Checkbox
                    value={
                      rowCheckboxes[item.id]
                        ? CHECKBOX_STATES.Checked
                        : CHECKBOX_STATES.Empty
                    }
                    onChange={(e) => {
                      e.stopPropagation();
                      handleRowCheckboxChange(item.id);
                    }}
                  />
                </NewTableData>

                {hasSessions && (
                  <NewTableData textAlign="left" width="20%">
                    <p
                      onClick={(e) => {
                        e.stopPropagation();
                        handleLoadSessions(
                          item.ticketTypeId,
                          item.ticketTypeName
                        );
                      }}
                      className="checkin-table-row-text"
                      style={{ textDecoration: "underline" }}
                    >
                      {item.sessionIds.length}{" "}
                      {item.sessionIds.length > 1 ? "sessões" : "sessão"}
                    </p>
                  </NewTableData>
                )}

                <NewTableData textAlign="left" width="20%">
                  <p className="checkin-table-row-text">{item.sectorName}</p>
                </NewTableData>

                <NewTableData textAlign="left" width="20%">
                  <p className="checkin-table-row-text">
                    {item.ticketTypeName}
                  </p>
                </NewTableData>

                <NewTableData textAlign="left" width="20%">
                  <p className="checkin-table-row-text">{item.lotName}</p>
                </NewTableData>

                <NewTableData textAlign="right" width="15%">
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "flex-end",
                      width: "100%",
                    }}
                  >
                    <p className="checkin-table-row-text font-weight-bold">
                      {item.consumed} / {item.qtySold}
                    </p>
                  </div>
                </NewTableData>
              </NewTableRow>
            ))
          : []
      }
    />
  );
};

export default function CheckinTable(props: CheckinTableProps) {
  return (
    <TicketSessionsDrawerProvider>
      <CheckinTableComponent {...props} />
    </TicketSessionsDrawerProvider>
  );
}

export const CHECKBOX_STATES = {
  Checked: "Checked",
  Indeterminate: "Indeterminate",
  Empty: "Empty",
};
