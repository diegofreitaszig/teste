import { format, isAfter } from "date-fns";
import React, { Fragment, useEffect, useMemo, useState } from "react";
import { Spinner } from "react-bootstrap";
import { Trans, useTranslation } from "react-i18next";
import Swal from "sweetalert2";
import { toast } from "react-toastify";

import ButtonContained from "components/buttonContained";
import { CollapsibleContainer } from "components/collapsible-container";
import Loading from "components/loading";
import PageHeader from "components/v2/PageHeader";
import useQuery from "customerHooks/useQuery";
import financialApi from "services/BorderoApi";

import TransferIcon from "../../../assets/icons/TransferIcon.svg?react";
import Add from "../../../assets/icons/Add.svg?react";
import AddCircle from "../../../assets/icons/AddCircleWhite.svg?react";
import DeductionIcon from "../../../assets/icons/deductions-icon.svg?react";
import Download2 from "../../../assets/icons/download2.svg?react";
import TicketIcon from "../../../assets/icons/ticket-icon.svg?react";
import { ContainerContent } from "./components/container-content";

import { fetchDeductions, fetchSales, fetchTransfers } from "./services";

import { useBorderoDeductions } from "./hooks/useBorderoDeductions";
import { useBorderoSales } from "./hooks/useBorderoSales";
import { useBorderoTransfer } from "./hooks/useBorderoTransfer";

import DateRangePicker from "components/v2/DateRangePicker";
import SessionFilter, {
  parseResponseToExpectedFormat,
} from "components/v2/SessionFilter";
import { useCurrencyEventContext } from "contexts/currency-event-context";
import New_api from "services/NewApi";
import DeductionsModal from "./components/deductions-modal";
import { getSessions } from "services/sessions";

import "./styles.css";

const SalesSection = ({ title, cardData, tables }) => (
  <CollapsibleContainer title={title} icon={<TicketIcon />}>
    <ContainerContent borderoCardData={cardData} tableData={tables} />
  </CollapsibleContainer>
);

const DeductionsSection = ({
  title,
  cardData,
  tables,
  handleClick,
  buttonLabel,
  isAdmin,
  isSessionFilterEnabled,
}) => {
  return (
    <CollapsibleContainer title={title} icon={<DeductionIcon />}>
      <ContainerContent
        borderoCardData={cardData}
        tableData={tables}
        tableOptions={{ footerBackground: "#FFE1D7" }}
        warningMessage={
          isSessionFilterEnabled && (
            <Trans
              i18nKey="tickets:financialStatement.deductionsSessionsFilterWarning"
              components={{
                strong: <strong />,
              }}
            />
          )
        }
      />
      {isAdmin && (
        <ButtonContained
          className="primary-link d-flex justify-content-start align-items-center p-0 pb-4"
          onClick={handleClick}
          id="recordExpenseLabelDeductionSection"
          content={
            <Fragment>
              <Add />
              {buttonLabel}
            </Fragment>
          }
        />
      )}
    </CollapsibleContainer>
  );
};

const TransfersSection = ({
  title,
  cardData,
  tables,
  isSessionFilterEnabled,
}) => {
  return (
    <CollapsibleContainer title={title} icon={<TransferIcon />}>
      <ContainerContent
        borderoCardData={cardData}
        tableData={tables}
        warningMessage={
          isSessionFilterEnabled && (
            <Trans
              i18nKey="tickets:financialStatement.transfersSessionsFilterWarning"
              components={{
                strong: <strong />,
              }}
            />
          )
        }
      />
    </CollapsibleContainer>
  );
};

export const Bordero = () => {
  const {
    t,
    i18n: { language },
  } = useTranslation("tickets");
  const query = useQuery();
  const eventId = query.get("event_id");
  const [loading, setLoading] = useState(true);

  const [reload, setReload] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [error, setError] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [expenseInfo, setExpenseInfo] = useState<any>();
  const [transfers, setTransfers] = useState<any>({});
  const [deductions, setDeductions] = useState<any>({});
  const [sales, setSales] = useState<any>({});
  const [dates, setDates] = useState<any>({});

  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    const isAdmin = user.type === "GOD";

    setIsAdmin(isAdmin);
  }, []);
  const [sessions, setSessions] = useState([]);
  const [selectedSessions, setSelectedSessions] = useState([]);
  const isSessionFilterEnabled = useMemo(() => {
    return selectedSessions.length > 0;
  }, [selectedSessions]);

  const { currency, eventDetails, isLoading } = useCurrencyEventContext();

  const handleEdit = (expense) => {
    setExpenseInfo(expense);
    setIsOpen(true);
  };

  const handleDelete = (id) => {
    Swal.fire({
      title: t("financialStatement.modal.title"),
      text: t("financialStatement.modal.content"),
      icon: "warning",
      showCancelButton: true,
      reverseButtons: true,
      cancelButtonText: t("financialStatement.modal.cancelButton"),
      confirmButtonText: t("financialStatement.modal.confirmButton"),
      confirmButtonColor: "#0050C3",
    }).then(async (result) => {
      if (result.isConfirmed) {
        await New_api.delete(
          `/event/bordero/deductions/${id}?event_id=${eventId}`
        )
          .then(() => {
            setReload(true);
            toast.success(t("financialStatement.expenseDeleted"));
          })
          .catch(() => {
            toast.error(t("financialStatement.expenseDeletedError"));
          })
          .finally(() => {
            setReload(false);
          });
      }
    });
  };

  const { deductionsHelpers } = useBorderoDeductions({
    currency,
    handleDelete,
    handleEdit,
  });

  const { transferHelpers } = useBorderoTransfer({
    currency,
    handleDelete,
    handleEdit,
  });

  const { salesHelper } = useBorderoSales({ currency });

  const loadData = async (startDate, endDate) => {
    const dateParams =
      startDate && endDate
        ? `&startDate=${format(startDate, "yyyy-MM-dd")}&endDate=${format(
            endDate,
            "yyyy-MM-dd"
          )}`
        : "";
    try {
      setLoading(true);
      const shouldSendSessionsIds =
        eventDetails.version === 2 && eventDetails.hasSessions;
      let sessionsIds = undefined;
      let isAllSessions = false;
      if (shouldSendSessionsIds) {
        sessionsIds =
          selectedSessions.length > 0
            ? selectedSessions
            : sessions.flatMap((sessionDay) =>
                sessionDay.sessions.map((session) => session.id)
              );
        isAllSessions = selectedSessions.length === 0;
      }
      const [deductions, transfers, sales] = await Promise.all([
        fetchDeductions(eventId, dateParams, sessionsIds, isAllSessions),
        fetchTransfers(eventId, dateParams, sessionsIds, isAllSessions),
        fetchSales(eventId, dateParams, sessionsIds, isAllSessions),
      ]);
      deductions.headerData = deductionsHelpers.mapHeader(
        deductions.headerData
      );
      deductions.tables = deductionsHelpers.mapTables(deductions);
      transfers.headersData = transferHelpers.mapHeader(transfers.header);
      transfers.tables = transferHelpers.mapTables(
        transfers.transfers,
        transfers.total
      );
      sales.headersData = salesHelper.mapHeader(sales.totals);
      sales.tables = salesHelper.mapTables(sales);
      setSales(sales);
      setTransfers(transfers);
      setDeductions(deductions);
      setError(false);
    } catch (error) {
      console.log("error:", error);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const exportInXlxs = async () => {
    setIsDownloading(true);
    try {
      const dateParams =
        dates.startDate && dates.endDate
          ? `&startDate=${format(
              dates.startDate,
              "yyyy-MM-dd"
            )}&endDate=${format(dates.endDate, "yyyy-MM-dd")}`
          : "";
      const shouldSendSessionsIds =
        eventDetails.version === 2 && eventDetails.hasSessions;
      let sessionsIds = undefined;
      let isAllSessions = false;
      let response = null;
      if (shouldSendSessionsIds) {
        sessionsIds =
          selectedSessions.length > 0
            ? selectedSessions
            : sessions.flatMap((sessionDay) =>
                sessionDay.sessions.map((session) => session.id)
              );
        isAllSessions = selectedSessions.length === 0;
        response = await financialApi.get(
          `/bordero/xlsx?eventId=${eventId}&language=${language}${dateParams}`,
          { responseType: "blob", params: { sessionsIds, isAllSessions } }
        );
      } else {
        response = await financialApi.get(
          `/bordero/xlsx?eventId=${eventId}&language=${language}${dateParams}${
            shouldSendSessionsIds ? `&sessionsIds=${sessionsIds}` : ""
          }`,
          { responseType: "blob" }
        );
      }

      const href = URL.createObjectURL(response.data);
      const link = document.createElement("a");
      link.href = href;
      link.setAttribute("download", `${t("financialStatement.fileName")}.xlsx`);
      document.body.appendChild(link);
      link.click();
      URL.revokeObjectURL(href);
      document.body.removeChild(link);
    } catch (error) {
      Swal.fire({
        title: t("global:errors.ops"),
        icon: "error",
        text: t("global:errors.internalServerError"),
      });
    } finally {
      setIsDownloading(false);
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    setExpenseInfo(undefined);
  };

  const loadDefaultDates = async () => {
    const { created_at, end_date } = eventDetails;
    if (!created_at || !end_date) return;
    setDates({
      endDate: new Date(end_date),
      eventStartDate: new Date(created_at),
      startDate: new Date(created_at),
      eventEndDate: new Date(end_date),
    });
  };

  useEffect(() => {
    loadDefaultDates();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [eventId, currency, language, reload]);

  useEffect(() => {
    if (dates.eventStartDate && dates.eventEndDate) {
      loadData(dates.eventStartDate, dates.eventEndDate);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dates.eventStartDate, dates.eventEndDate]);

  useEffect(() => {
    loadDefaultDates();
    if (eventDetails?.version === 2) {
      getSessions(eventId).then((sessions) => {
        setSessions(sessions);
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [eventDetails?.created_at, eventDetails?.version, eventDetails?.end_date]);

  useEffect(() => {
    if (dates.startDate && dates.endDate) {
      loadData(dates.startDate, dates.endDate);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedSessions]);

  return (
    <div>
      <PageHeader
        title={t("financialStatement.title")}
        subtitle={t("financialStatement.subtitle")}
        className="bg-white"
        children={
          isAdmin && (
            <div className="expenses-button">
              <ButtonContained
                className="primary-contained new-primary-contained"
                onClick={() => setIsOpen(true)}
                id="recordExpenseMainButton"
                content={
                  <Fragment>
                    {t("financialStatement.recordExpense")} <AddCircle />
                  </Fragment>
                }
              />
            </div>
          )
        }
      />
      <div className="bordero-container">
        {loading || isLoading ? (
          <Loading title={t("global:loadingText")} />
        ) : error ? (
          <div>
            <p>{t("global:errors.somethingWentWrong")}</p>
          </div>
        ) : (
          <>
            <div className="bordero-filters">
              <div className="bordero-filters-container">
                <div className="bordero-filter-wrapper">
                  <span>Filtre por data</span>
                  <DateRangePicker
                    min={dates.eventStartDate}
                    max={
                      isAfter(dates.eventEndDate, new Date())
                        ? new Date()
                        : dates.eventEndDate
                    }
                    defaultValues={{
                      startDate: dates.startDate,
                      endDate: isAfter(dates.endDate, new Date())
                        ? new Date()
                        : dates.endDate,
                    }}
                    onDateSelect={(values) => {
                      const { startDate, endDate } = values;
                      if (startDate && endDate) {
                        setDates((prev) => ({ ...prev, startDate, endDate }));
                        loadData(startDate, endDate);
                      }
                    }}
                  />
                </div>

                {eventDetails.version === 2 && (
                  <div className="bordero-filter-wrapper">
                    <span>Filtre por sessão</span>
                    <SessionFilter
                      filterSessions={(sessionIds) => {
                        setSelectedSessions(sessionIds);
                      }}
                      sessions={parseResponseToExpectedFormat(sessions)}
                      defaultSelected={selectedSessions}
                      size="small"
                    />
                  </div>
                )}
              </div>
              <div className="h-100 d-flex align-items-end">
                <div className="d-flex align-items-center justify-content-end">
                  <ButtonContained
                    className="secondary-outlined"
                    id="export-button"
                    onClick={() => exportInXlxs()}
                    content={
                      <Fragment>
                        {isDownloading ? (
                          <Spinner
                            animation="border"
                            variant="primary"
                            size="sm"
                          />
                        ) : (
                          <Fragment>
                            <Download2 stroke="#0050C3" />
                            <span className="export-text">
                              {t("financialStatement.export")}
                            </span>
                          </Fragment>
                        )}
                      </Fragment>
                    }
                  />
                </div>
              </div>
            </div>
            <SalesSection
              title={t("financialStatement.sales")}
              cardData={sales.headersData}
              tables={sales.tables}
            />
            <DeductionsSection
              title={t("financialStatement.deductions")}
              cardData={deductions.headerData}
              tables={deductions.tables}
              handleClick={() => setIsOpen(true)}
              buttonLabel={t("financialStatement.recordExpense")}
              isAdmin={isAdmin}
              isSessionFilterEnabled={isSessionFilterEnabled}
            />
            <TransfersSection
              title={t("financialStatement.transfers")}
              cardData={transfers.headersData}
              tables={transfers.tables}
              isSessionFilterEnabled={isSessionFilterEnabled}
            />
          </>
        )}
      </div>
      <DeductionsModal
        expense={expenseInfo}
        isOpen={isOpen}
        setReload={setReload}
        onClose={handleClose}
      />
    </div>
  );
};
