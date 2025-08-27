import debounce from "lodash/debounce";
import React, { Fragment, useEffect, useMemo, useState } from "react";
import Swal from "sweetalert2";
import { Alert } from "react-bootstrap";
import { useTranslation } from "react-i18next";

import ButtonContained from "components/buttonContained";
import CreateTransferModal from "components/transfer-modals/create-transfer-modal";
import TransferDetailsModal from "components/transfer-modals/transfer-details-modal";
import { useCurrencyEventContext } from "contexts/currency-event-context";
import { useLanguageSettings } from "hooks/language-settings";
import { isWhitelabel } from "services/constants";
import New_api from "services/NewApi";

import { formatCurrency } from "utils";

import Warning from "assets/icons/warning-yellow.svg?react";

import PageHeader from "components/v2/PageHeader";

import TransferCards from "./TransferCards";
import TransferTable from "./TransferTable";
import TransferTableFilters from "./TransferTableFilters";
import { verifyTransferEligibility } from "./services";

import "./styles.css";

export default function FinanceiroTransferencias() {
  const user = JSON.parse(localStorage.getItem("user"));
  const urlParams = new URLSearchParams(window.location.search);

  const { currency: backofficeCurrency, symbol: backofficeSymbol } =
    useLanguageSettings();
  const { currency: eventCurrency, currencySymbol: eventSymbol } =
    useCurrencyEventContext();

  const [transferencias, setTransferencias] = useState([]);

  const eventId = useMemo(() => urlParams.get("event_id"), [urlParams]);

  const {
    t,
    i18n: { language },
  } = useTranslation("transfers");

  const [costs, setCosts] = useState();
  const [summary, setSummary] = useState({
    available: 0,
    waiting: 0,
    paid: 0,
    analyse: 0,
    in_analysis: 0,
    pending: 0,
    blocked: 0,
    blockedPercentage: 0,
    netBalance: 0,
  });
  const [atualizaPaginaAtual, setAtualizaPaginaAtual] = useState();
  const [atualizaUltimaPagina, setAtualizaUltimaPagina] = useState();
  const [atualizaQuantPesquisa, setAtualizaQuantPesquisa] = useState();
  const [filteredByStatus, setFilteredByStatus] = useState([]);
  const [filteredByDestiny, setFilteredByDestiny] = useState<string>("");
  const [filteredByRecipientOrEvent, setFilteredByRecipientOrEvent] =
    useState();
  const [reload, setReload] = useState(false);
  const [perPage, setPerPage] = useState(initialPerPage);

  const [eventName, setEventName] = useState();
  const [showCreate, setShowCreate] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [isButtonDisabled, setIsButtonDisabled] = useState(false);
  const [selectedTransfer, setSelectedTransfer] = useState();
  const [isLoading, setIsLoading] = useState(true);
  const [defaultEventOrgInfo, setDefaultEventOrgInfo] = useState(null);
  const [statusList, setStatusList] = useState([]);
  const [transactionStatus, setTransactionStatus] = useState(null);
  const [isEventContext, setEventContext] = useState(false);
  const [originalStatusList, setOriginalStatusList] = useState([]);

  const currency = isEventContext ? eventCurrency : backofficeCurrency;
  const symbol = isEventContext ? eventSymbol : backofficeSymbol;

  const statusBuilder = {
    SOLICITADO: {
      name: "SOLICITADO",
      displayName: `${t("transfers:badges.requested").toUpperCase()}`,
    },
    "EM ANÁLISE": {
      name: "EM ANÁLISE",
      displayName: `${t("transfers:badges.review").toUpperCase()}`,
    },
    APROVADO: {
      name: "APROVADO",
      displayName: `${t("transfers:badges.approved").toUpperCase()}`,
    },
    PAGO: {
      name: "PAGO",
      displayName: `${t("transfers:badges.paid").toUpperCase()}`,
    },
    CANCELADO: {
      name: "CANCELADO",
      displayName: `${t("transfers:badges.canceled").toUpperCase()}`,
    },
    RECUSADO: {
      name: "RECUSADO",
      displayName: `${t("transfers:badges.denied").toUpperCase()}`,
    },
  };

  const statusOptions = {
    "EM ANÁLISE": [
      statusBuilder.SOLICITADO.displayName,
      statusBuilder.RECUSADO.displayName,
      statusBuilder.APROVADO.displayName,
    ],
    APROVADO: [
      statusBuilder.PAGO.displayName,
      statusBuilder.CANCELADO.displayName,
      statusBuilder.RECUSADO.displayName,
      statusBuilder.SOLICITADO.displayName,
    ],
  };

  useEffect(() => {
    setIsLoading(true);
    New_api.get("/transfer_transactions_statuses").then(({ data }) => {
      const status = data.map(({ name, id }) => {
        return {
          value: { id, name },
          label: statusBuilder[name.toUpperCase()]?.displayName,
          id,
        };
      });

      setOriginalStatusList(status);
      setStatusList(status);
    });

    if (eventId) {
      New_api.get(`transfers/organization-info/${eventId}`)
        .then(({ data }) => setDefaultEventOrgInfo(data))
        .catch((error) => console.error(error));

      organizationsInfoFetch();
      setEventContext(true);
      carregaTransferencias(eventId, "initial", 1, perPage);

      New_api.get(`/events/${eventId}`, {
        params: {
          fields: ["name", "end_date", "event_status", "organization_id"],
        },
      })
        .then(
          async ({
            data: { name, end_date, event_status, organization_id },
          }) => {
            setEventName(name);
            if (activateTransferLock) {
              await verifyTransferEligibility({
                end_date,
                event_status,
                organization_id,
                userId: user.id,
                isAdmin: user.is_admin,
                disableButton: () => setIsButtonDisabled(true),
              });
            }
          }
        )
        .catch(() => {
          Swal.fire({
            title: "Ops!",
            icon: "error",
            text: "Ocorreu um erro interno, por favor tente novamente",
            confirmButtonText: "Ok",
          });
        });

      setIsLoading(false);
    } else {
      setEventContext(false);
      setIsLoading(false);
    }
    // eslint-disable-next-line
  }, [eventId, t]);

  useEffect(() => {
    // eslint-disable-next-line
    if (eventId) {
      carregaTransferencias(eventId, "initial", 1, perPage);
    } else {
      carregaTransferencias(null);
    }

    setReload(false);
    setShowDetails(false);
    // eslint-disable-next-line
  }, [reload]);

  const organizationsInfoFetch = () => {
    New_api.get(`transfers/organization-info/${eventId}`)
      .then(({ data }) => setDefaultEventOrgInfo(data))
      .catch((error) => console.error(error));
  };

  const carregaTransferencias = (
    id = null,
    typePage = "initial",
    numberPage = 1,
    perPage = initialPerPage
  ) => {
    setIsLoading(true);
    let changeNumberPage = numberPage;
    let pageConsult = {
      page: numberPage,
      per_page: perPage,
      by_search: filteredByRecipientOrEvent,
      by_status: filteredByStatus,
      by_destiny: filteredByDestiny,
    };

    switch (typePage) {
      case "Initial":
        pageConsult = {
          page: 1,
          per_page: perPage,
          by_search: filteredByRecipientOrEvent,
          by_status: filteredByStatus,
          by_destiny: filteredByDestiny,
        };
        break;

      case "right":
        if (atualizaUltimaPagina && numberPage >= atualizaUltimaPagina) {
          pageConsult = {
            page: numberPage,
            per_page: perPage,
            by_search: filteredByRecipientOrEvent,
            by_status: filteredByStatus,
            by_destiny: filteredByDestiny,
          };
        } else {
          changeNumberPage++;
          pageConsult = {
            page: changeNumberPage,
            per_page: perPage,
            by_search: filteredByRecipientOrEvent,
            by_status: filteredByStatus,
            by_destiny: filteredByDestiny,
          };
        }
        break;
      case "current":
        pageConsult = {
          page: numberPage,
          per_page: perPage,
          by_search: filteredByRecipientOrEvent,
          by_status: filteredByStatus,
          by_destiny: filteredByDestiny,
        };
        break;

      case "left":
        changeNumberPage--;
        pageConsult = {
          page: changeNumberPage,
          per_page: perPage,
          by_search: filteredByRecipientOrEvent,
          by_status: filteredByStatus,
          by_destiny: filteredByDestiny,
        };
        if (numberPage <= 0) {
          pageConsult = {
            page: 1,
            per_page: perPage,
            by_search: filteredByRecipientOrEvent,
            by_status: filteredByStatus,
            by_destiny: filteredByDestiny,
          };
        }
        break;

      case "lastPage":
        pageConsult = {
          page: numberPage,
          per_page: perPage,
          by_search: filteredByRecipientOrEvent,
          by_status: filteredByStatus,
          by_destiny: filteredByDestiny,
        };
        break;
      default:
        pageConsult = {
          page: 1,
          per_page: perPage,
          by_search: filteredByRecipientOrEvent,
          by_status: filteredByStatus,
          by_destiny: filteredByDestiny,
        };
    }

    if ((id || eventId) && user.is_admin) {
      pageConsult["by_event"] = id || eventId;
    }

    const route = user.is_admin
      ? "transfers"
      : `/transfers?by_event=${eventId || id}`;

    const listPromise = New_api.get(route, { params: pageConsult }).then(
      (res) => {
        setTransferencias(res.data.data);
        setAtualizaPaginaAtual(res.data.meta.current_page);
        setAtualizaUltimaPagina(res.data.meta.last_page);
        setAtualizaQuantPesquisa(res.data.meta.total);
      }
    );

    Promise.all([listPromise, fetchSummary()])
      .then(() => {
        if (document.getElementById("loading")) {
          document.getElementById("loading").classList.add("esconde");
        }
      })
      .catch(() => {
        Swal.fire({
          title: "Ops!",
          icon: "error",
          text: "Ocorreu um erro interno, por favor tente novamente",
          confirmButtonText: "Ok",
        });
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  function fetchSummary() {
    let summaryPromise = Promise.resolve();

    if (!!eventId) {
      summaryPromise = New_api.get(`transfers/summary/${eventId}`).then(
        (res) => {
          setSummary((prevState) => ({ ...prevState, ...res.data.summary }));
          setCosts(res.data.deductions.headerData.costsTotal);
        }
      );
    }

    return summaryPromise;
  }

  function openModalDetailsTransfer(item) {
    const { status } = item;

    statusOptionsListBuilder(status.toUpperCase());
    setTransactionStatus({
      label: t(statusBuilder[status.toUpperCase()].displayName),
      value: originalStatusList.find(
        (item) => item.value.name.toUpperCase() === status.toUpperCase()
      ),
    });

    if (!!user.is_admin) {
      setDefaultEventOrgInfo((prevState) => ({
        ...prevState,
        ...item.event,
      }));
    }

    setSelectedTransfer(item);
    setShowDetails(true);
  }

  const statusOptionsListBuilder = (status: string) => {
    const statusItems = [
      statusBuilder["APROVADO"].name,
      statusBuilder["EM ANÁLISE"].name,
    ].includes(status)
      ? statusOptions[status]
      : [statusBuilder.SOLICITADO.displayName];

    if (status.toUpperCase() !== statusBuilder.SOLICITADO.name) {
      setStatusList(
        originalStatusList.filter((status) =>
          statusItems.includes(status.label)
        )
      );
    } else {
      setStatusList(
        originalStatusList.filter(
          (status) => !statusItems.includes(status.label)
        )
      );
    }
  };

  const handleUpdatePerPage = (event) => {
    const newPerPage = event.target.value;

    setPerPage(newPerPage);
    carregaTransferencias(eventId, "initial", 1, perPage);
  };

  const handleApproval = (transfer, error) => {
    if (error) {
      setTransactionStatus(
        originalStatusList.find(({ name }) => name === "AGUARDANDO PAGAMENTO")
      );
      Swal.fire({
        title: t("transfers:swal.approve.error"),
        icon: "warning",
        text: error.response.data.message,
        confirmButtonText: "Ok",
      });
    } else {
      carregaTransferencias();
      setShowDetails(false);
      Swal.fire({
        title: t("transfers:swal.approve.success"),
        icon: "success",
        confirmButtonText: "Ok",
      });

      const index = transferencias.findIndex((item) => item.id === transfer.id);

      transferencias[index] = transfer;
      setTransferencias([...transferencias]);
      setIsLoading(false);
    }
  };

  const handleRefuse = (transfer, error) => {
    if (error) {
      setTransactionStatus(
        originalStatusList.find(({ name }) => name === "EM ANÁLISE")
      );
      Swal.fire({
        title: t("transfers:swal.refuse.error"),
        icon: "warning",
        text: error.response.data.message,
        confirmButtonText: "Ok",
      });
    } else {
      carregaTransferencias();
      setShowDetails(false);
      Swal.fire({
        title: t("transfers:swal.refuse.success"),
        icon: "success",
        confirmButtonText: "Ok",
      });

      const index = transferencias.findIndex((item) => item.id === transfer.id);

      transferencias[index] = transfer;
      setTransferencias([...transferencias]);
      setIsLoading(false);
    }
  };

  const handleCreation = (transfer, error) => {
    if (error) {
      const title = error.message.includes("500")
        ? t("transfers:creationError.internalTitle")
        : t("transfers:creationError.validationTitle");
      const text = error.message.includes("500")
        ? t("transfers:creationError.internalText")
        : t("transfers:creationError.validationText");

      Swal.fire({
        title,
        icon: "error",
        text,
        confirmButtonColor: "#3085d6",
        confirmButtonText: "OK",
      });
    } else {
      const text = `${t("transfers:swal.create.success.subtitle", {
        transferKey: transfer?.pix_key
          ? t("transfers:swal.create.success.pixKey")
          : t("transfers:swal.create.success.bankAccount"),
        transferValue: formatCurrency(transfer?.amount, {
          currency,
          isCents: true,
          language: language as "pt-BR" | "en-US" | "es-ES",
        }),
      })}`;

      Swal.fire({
        title: transfer?.justification_document_link
          ? t("transfers:swal.create.success.title")
          : t("transfers:swal.create.success.titleApproved"),
        icon: "success",
        text,
        confirmButtonText: "Ok",
      });
      organizationsInfoFetch();
      fetchSummary()
        .then(() => {})
        .catch(() => window.location.reload());

      setTransferencias([transfer, ...transferencias]);
    }
  };

  const handleTransferModalClose = () => {
    setTransactionStatus(null);
    setStatusList(originalStatusList);
    setShowDetails((prevState) => !prevState);
    if (!!user.is_admin && !eventId) {
      setDefaultEventOrgInfo(null);
    }
  };

  const handleCreationStatusLog = (transferInfos) => {
    New_api.post("/transfer_transactions_logs", transferInfos)
      .catch((error) => {
        handleTransferModalClose();
        console.error(error);
      })
      .finally(() => setReload(true));
  };

  const handleTransactionStatus = (status, transferInfos) => {
    setTransactionStatus(status);

    const paid = t("transfers:badges.paid").toUpperCase();
    const denied = t("transfers:badges.denied").toUpperCase();

    if (![paid, denied].includes(status.label)) {
      handleCreationStatusLog(transferInfos);
      setTransferencias((prevState) =>
        prevState.map((transfer) => ({
          ...transfer,
          status:
            transferInfos.transfer_transaction_id === transfer.id
              ? status.label
              : transfer.status,
        }))
      );
    }
  };

  const filterStatus = (e) => {
    const status = e.map((item) => item.value.name);
    setFilteredByStatus(status);
    setReload(true);
  };

  const filterDestiny = (e) => {
    if (e !== null) {
      setFilteredByDestiny(e.value);
    } else {
      setFilteredByDestiny("");
    }
    setReload(true);
  };

  const debouncedFilterRecipientOrEvent = debounce(async (value) => {
    setFilteredByRecipientOrEvent(value);
    setReload(true);
  }, 800);

  const filterRecipientOrEvent = (e) => {
    debouncedFilterRecipientOrEvent(e.target.value.trim());
  };

  return (
    <Fragment>
      <PageHeader
        title={t("transfers:header.title")}
        subtitle={t("transfers:header.subtitle")}
        className="transfers-page-header"
        children={
          <div className="transfers-button">
            <ButtonContained
              tooltipText={
                isButtonDisabled ? t("transfers:tooltip.text") : undefined
              }
              disabled={isButtonDisabled}
              className={
                isButtonDisabled
                  ? "disabled-contained-2"
                  : "new-primary-contained primary-contained"
              }
              onClick={() => setShowCreate(true)}
              content={
                user.is_admin
                  ? t("transfers:header.buttonText1")
                  : t("transfers:header.buttonText2")
              }
            />
          </div>
        }
      />

      <div id="transfer-transactions" className="transfer-transactions-wrapper">
        {!!eventId && isButtonDisabled && (
          <div>
            <Alert className="warning-box transfer-transactions-warning-box">
              <Alert.Heading className="mr-3">
                <Warning width={24} height={24} />
              </Alert.Heading>
              <div>
                {t("transfers:warningBox.textPart1")}{" "}
                <Alert.Link
                  href="https://wa.me/5511977401869"
                  className="warning-box-link"
                >
                  {t("transfers:warningBox.textPart2")}
                </Alert.Link>{" "}
                {t("transfers:warningBox.textPart3")}
              </div>
            </Alert>
          </div>
        )}

        <div
          id="transfer-transactions-content"
          className="transfer-transactions-content"
        >
          {!!eventId && (
            <TransferCards
              summary={summary}
              isLoading={isLoading}
              costs={costs}
              isEventContext={isEventContext}
            />
          )}

          <TransferTableFilters
            eventId={eventId}
            exportInXlxsParams={{
              by_search: filteredByRecipientOrEvent,
              by_status: filteredByStatus,
              by_destiny: filteredByDestiny,
            }}
            filterRecipientOrEvent={filterRecipientOrEvent}
            filterStatus={filterStatus}
            filterDestiny={filterDestiny}
            originalStatusList={originalStatusList}
          />

          {/** USE NEW TABLE COMPONENT */}
          <TransferTable
            eventId={eventId}
            isAdmin={user.is_admin}
            isWhitelabel={!!isWhitelabel}
            isLoading={isLoading}
            transferencias={transferencias}
            currency={currency}
            openModalDetailsTransfer={openModalDetailsTransfer}
            perPage={perPage}
            handleUpdatePerPage={handleUpdatePerPage}
            atualizaPaginaAtual={atualizaPaginaAtual}
            atualizaQuantPesquisa={atualizaQuantPesquisa}
            atualizaUltimaPagina={atualizaUltimaPagina}
            carregaTransferencias={carregaTransferencias}
          />
        </div>

        {!isLoading && (
          <CreateTransferModal
            show={showCreate}
            currency={currency}
            title={
              user.is_admin
                ? t("transfers:header.buttonText1")
                : t("transfers:header.buttonText2")
            }
            statusList={statusList}
            maxValue={
              user.is_admin ? Number.MAX_SAFE_INTEGER : summary.available
            }
            eventId={Number(eventId)}
            eventName={user.is_admin ? null : eventName}
            onError={(error) => handleCreation(null, error)}
            onSuccess={(transfer) => handleCreation(transfer, null)}
            onClose={() => setShowCreate(false)}
            defaultEventOrgInfo={defaultEventOrgInfo}
            formatCurrency={formatCurrency}
          />
        )}

        <TransferDetailsModal
          show={showDetails}
          transactionStatus={transactionStatus}
          statusList={statusList}
          currency={currency}
          currencySymbol={symbol}
          transfer={selectedTransfer}
          setSelectedTransfer={setSelectedTransfer}
          onApprove={handleApproval}
          onRefuse={handleRefuse}
          handleTransactionStatus={handleTransactionStatus}
          onClose={handleTransferModalClose}
          statusOptionsListBuilder={statusOptionsListBuilder}
          defaultEventOrgInfo={defaultEventOrgInfo}
        />
      </div>
    </Fragment>
  );
}

const initialPerPage = 25;
const activateTransferLock = import.meta.env.VITE_TRANSFER_LOCK === "1";
