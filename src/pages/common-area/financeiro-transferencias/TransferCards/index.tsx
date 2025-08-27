import React from "react";
import { useTranslation } from "react-i18next";

import { formatCurrency } from "utils";
import DetailCard from "components/v2/DetailCard";
import { useCurrencyEventContext } from "contexts/currency-event-context";
import { useLanguageSettings } from "hooks/language-settings";
import { isWhitelabel } from "services/constants";

import "./styles.css";

interface TransferCardsProps {
  summary: {
    available: number;
    waiting: number;
    paid: number;
    analyse: number;
    in_analysis: number;
    pending: number;
    blocked: number;
    blockedPercentage: number;
    netBalance: number;
  };
  costs: number;
  isEventContext: boolean;
  isLoading: boolean;
}

const TransferCards = ({
  summary,
  costs,
  isEventContext,
  isLoading,
}: TransferCardsProps) => {
  const {
    t,
    i18n: { language },
  } = useTranslation("transfers");
  const { currency: backofficeCurrency } = useLanguageSettings();
  const { currency: eventCurrency } = useCurrencyEventContext();
  const currency = isEventContext ? eventCurrency : backofficeCurrency;

  return isWhitelabel ? (
    <div id="card" className="col-12">
      <div className="row">
        <div className="col-md-4  mb-3 pr-2">
          <DetailCard
            title={t("transfers:cards.eventBalance")}
            content={formatCurrency(summary.available || 0, {
              currency,
              isCents: true,
              language: language as "pt-BR" | "en-US" | "es-ES",
            })}
            isLoading={isLoading}
          />
        </div>
        <div className="col-md-4  mb-3 pr-2">
          <DetailCard
            title={t("transfers:cards.transfersInAnalysis")}
            content={formatCurrency(summary.in_analysis || 0, {
              currency,
              isCents: true,
              language: language as "pt-BR" | "en-US" | "es-ES",
            })}
            isLoading={isLoading}
          />
        </div>
        <div className="col-md-4  mb-3  pr-2">
          <DetailCard
            title={t("transfers:cards.transfersPaid")}
            content={formatCurrency(summary.paid || 0, {
              currency,
              isCents: true,
              language: language as "pt-BR" | "en-US" | "es-ES",
            })}
            isLoading={isLoading}
          />
        </div>
      </div>
    </div>
  ) : (
    <div id="card" className="transfer-cards-wrapper">
      <DetailCard
        isLoading={isLoading}
        title={t("transfers:cards.allValueSold")}
        tooltip={t("transfers:cards.allValueTooltip")}
        tooltipClassName="first-transfer-card-tooltip"
        content={formatCurrency(summary.netBalance, {
          currency,
          isCents: true,
          language: language as "pt-BR" | "en-US" | "es-ES",
        })}
        subTitle={
          <span className="card-subtitle-text">
            {t("transfers:cards.netValueSubtitle", {
              totalSales: formatCurrency(
                Number(summary.netBalance + costs) || 0,
                {
                  currency,
                  isCents: true,
                  language: language as "pt-BR" | "en-US" | "es-ES",
                }
              ),
              totalCosts: formatCurrency(costs, {
                currency,
                isCents: true,
                language: language as "pt-BR" | "en-US" | "es-ES",
              }),
            })}
          </span>
        }
      />

      <DetailCard
        isLoading={isLoading}
        title={t("transfers:cards.blocked")}
        content={formatCurrency(summary.blocked > 0 ? summary.blocked : 0, {
          currency,
          isCents: true,
          language: language as "pt-BR" | "en-US" | "es-ES",
        })}
        tooltip={t("transfers:cards.blockedTooltip", {
          blockedValue: summary.blockedPercentage,
        })}
        subTitle={
          <span className="card-subtitle-text">
            {t("transfers:cards.blockedSubtitle")}
          </span>
        }
      />

      <DetailCard
        isLoading={isLoading}
        title={t("transfers:cards.transfers")}
        content={formatCurrency(
          summary.paid +
            summary.waiting +
            summary.in_analysis +
            summary.pending,
          {
            currency,
            isCents: true,
            language: language as "pt-BR" | "en-US" | "es-ES",
          }
        )}
        tooltip={t("transfers:cards.transfersTooltip")}
        subTitle={
          <span>
            <p className="card-subtitle-text">
              {`${formatCurrency(summary.pending + summary.in_analysis, {
                currency,
                isCents: true,
                language: language as "pt-BR" | "en-US" | "es-ES",
              })} ${t("transfers:cards.pendingTransfers")}`}
            </p>
            <p className="card-subtitle-text">
              {`${formatCurrency(summary.waiting, {
                currency,
                isCents: true,
                language: language as "pt-BR" | "en-US" | "es-ES",
              })} ${t("transfers:cards.waitingPayment")}`}
            </p>
            <p className="card-subtitle-text">
              {`${formatCurrency(summary.paid, {
                currency,
                isCents: true,
                language: language as "pt-BR" | "en-US" | "es-ES",
              })} ${t("transfers:cards.paidTransfers")}`}
            </p>
          </span>
        }
      />

      <DetailCard
        isLoading={isLoading}
        title={t("transfers:cards.avaliableToTransfer")}
        content={formatCurrency(summary.available > 0 ? summary.available : 0, {
          currency,
          isCents: true,
          language: language as "pt-BR" | "en-US" | "es-ES",
        })}
        tooltip={t("transfers:cards.availableTooltip")}
        subTitle={
          <span className="card-subtitle-text">
            {summary.available <= 0 ? (
              <>
                {summary.available === 0
                  ? t("transfers:cards.zeroAvailableSubtitle")
                  : t("transfers:cards.negativeAvailableSubtitle", {
                      availableAmount: formatCurrency(
                        Math.abs(summary.available),
                        {
                          currency,
                          isCents: true,
                          language: language as "pt-BR" | "en-US" | "es-ES",
                        }
                      ),
                    })}
              </>
            ) : (
              t("transfers:cards.valuesAt")
            )}
          </span>
        }
      />
    </div>
  );
};

export default TransferCards;
