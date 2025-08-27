import { IconProp } from "@fortawesome/fontawesome-svg-core";
import {
  faAngleDoubleLeft,
  faAngleDoubleRight,
  faAngleLeft,
  faAngleRight,
  faPlus,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { Fragment } from "react";
import { useTranslation } from "react-i18next";

import TableSkeleton from "../TableSkeleton";
import { dateFormatter } from "utils/date-formatter";
import { formatCurrency } from "utils";
import { destinyKeys } from "services/constants";

import "./styles.css";

interface Props {
  eventId?: string;
  isAdmin: boolean;
  isWhitelabel: boolean;
  isLoading: boolean;
  transferencias: any[];
  currency: "BRL" | "USD" | "EUR";
  openModalDetailsTransfer: (transfer: any) => void;

  perPage: number;
  handleUpdatePerPage: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  atualizaPaginaAtual: number;
  atualizaQuantPesquisa: number;
  atualizaUltimaPagina: number;
  carregaTransferencias: (
    eventId: string,
    direction: string,
    page: number,
    perPage: number
  ) => void;
}

const TransferTable = ({
  eventId,
  isAdmin,
  isWhitelabel,
  isLoading,
  transferencias,
  currency,
  openModalDetailsTransfer,
  perPage,
  handleUpdatePerPage,
  atualizaPaginaAtual,
  atualizaQuantPesquisa,
  atualizaUltimaPagina,
  carregaTransferencias,
}: Props) => {
  const {
    t,
    i18n: { language },
  } = useTranslation("transfers");

  return (
    <div className="transfer-transactions-table">
      <div className="transfer-transactions-table-wrapper">
        <div className="transfer-transactions-table-padding" />
        <table id="table-totalsales" className="table table-sm card-table">
          <thead className="thead-light">
            <tr>
              {!eventId && (
                <Fragment>
                  <th scope="col">{t("table.eventColumn")}</th>
                </Fragment>
              )}
              {!!isAdmin && !isWhitelabel && (
                <th scope="col" className="text-left">
                  {t("table.orgColumn")}
                </th>
              )}
              <th scope="col" className="text-left">
                {t("table.userColumn")}
              </th>
              <th scope="col" className="text-center">
                {t("table.orderColumn")}
              </th>
              <th scope="col" className="text-center">
                {t("table.dateColumn")}
              </th>
              <th scope="col" className="text-center transfer-value-column">
                {t("table.valueColumn")}
              </th>
              <th scope="col" className="text-center">
                {t("table.destinyColumn")}
              </th>
              <th scope="col" className="text-center transfer-status-column">
                {t("table.statusColumn")}
              </th>
              <th scope="col" className="text-center">
                {t("table.detailsColumn")}
              </th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <TableSkeleton
                showEventColumn={!!eventId ? false : true}
                showOrgColumn={!!isAdmin && !isWhitelabel ? true : false}
                rows={5}
              />
            ) : (
              transferencias.map((transfer) => (
                <tr id="trow-transfers" key={transfer.id}>
                  {!eventId && (
                    <Fragment>
                      <td className="details-code-user">
                        {transfer.event ? transfer.event.name : ""}
                      </td>
                    </Fragment>
                  )}
                  {!!isAdmin && !isWhitelabel && (
                    <td className="details-code-user">
                      {transfer.event.organization?.name || "N/A"}
                    </td>
                  )}
                  <td className="text-left">{transfer.name}</td>
                  <td className="text-center">
                    {`${transfer.requester?.first_name} ${transfer.requester?.last_name}`}{" "}
                    <br />
                    {transfer.requester?.email}
                  </td>
                  <td className="text-center">
                    {dateFormatter(transfer.created_at, {
                      shouldShowTime: true,
                      locale: language as "pt-BR" | "en-US" | "es-ES",
                    })}
                  </td>
                  <td className="text-center">
                    {formatCurrency(transfer.amount, {
                      currency,
                      isCents: true,
                      language: language as "pt-BR" | "en-US" | "es-ES",
                    })}
                  </td>
                  <td className="text-center">
                    {destinyKeys[transfer.destiny] || t("table.notInformed")}
                  </td>
                  <td className="text-center">
                    <span
                      className={
                        "status-badge " +
                        statusBuilder[transfer.status.toUpperCase()]?.class
                      }
                    >
                      {t(
                        `badges.${
                          statusBuilder[transfer.status.toUpperCase()]?.class
                        }`
                      ).toUpperCase()}
                    </span>
                  </td>
                  <td>
                    <div className="d-flex justify-content-center">
                      <button
                        type="button"
                        className="btn-table"
                        onClick={() => openModalDetailsTransfer(transfer)}
                      >
                        <FontAwesomeIcon icon={faPlus as IconProp} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {transferencias.length > 0 && !isLoading && (
        <div className="col-12">
          <div className="row d-flex justify-content-between datatable-footer">
            <div className="col-md-6 d-flex align-items-center">
              <span className="mr-2 ">{t("pagination.resultsByPage")}</span>
              <div>
                <select name="SelecaoPorPagina" onChange={handleUpdatePerPage}>
                  <option value="25">25</option>
                  <option value="50">50</option>
                  <option value="75">75</option>
                  <option value="100">100</option>
                </select>
              </div>
            </div>
            <div className="col-md-6 d-flex justify-content-end align-items-center datatable-buttons">
              {perPage * (atualizaPaginaAtual ?? 0) >=
              (atualizaQuantPesquisa ?? 0) ? (
                <span>
                  {`${t("pagination.exhibit")} ${atualizaQuantPesquisa} ${t(
                    "pagination.of"
                  )} ${atualizaQuantPesquisa}`}
                </span>
              ) : (
                <span>
                  {`${t("pagination.exhibit")} ${
                    perPage * (atualizaPaginaAtual ?? 0)
                  } ${t("pagination.of")} ${atualizaQuantPesquisa}`}
                </span>
              )}

              <button
                type="button"
                onClick={() => {
                  carregaTransferencias(eventId, "initial", 1, perPage);
                }}
              >
                <FontAwesomeIcon icon={faAngleDoubleLeft as IconProp} />
              </button>
              <button
                type="button"
                onClick={() => {
                  carregaTransferencias(
                    eventId,
                    "left",
                    atualizaPaginaAtual,
                    perPage
                  );
                }}
              >
                <FontAwesomeIcon icon={faAngleLeft as IconProp} />
              </button>
              <span>
                {`${t("pagination.page")} ${atualizaPaginaAtual} ${t(
                  "pagination.of"
                )} ${atualizaUltimaPagina}`}
              </span>

              <button
                type="button"
                onClick={() => {
                  carregaTransferencias(
                    eventId,
                    "right",
                    atualizaPaginaAtual,
                    perPage
                  );
                }}
              >
                <FontAwesomeIcon icon={faAngleRight as IconProp} />
              </button>

              <button
                type="button"
                onClick={() => {
                  carregaTransferencias(
                    eventId,
                    "lastPage",
                    atualizaUltimaPagina,
                    perPage
                  );
                }}
              >
                <FontAwesomeIcon icon={faAngleDoubleRight as IconProp} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const statusBuilder = {
  SOLICITADO: {
    class: "requested",
  },
  "EM ANÁLISE": {
    class: "review",
  },
  APROVADO: {
    class: "approved",
  },
  PAGO: {
    class: "paid",
  },
  CANCELADO: {
    class: "canceled",
  },
  RECUSADO: {
    class: "denied",
  },
};

export default TransferTable;
