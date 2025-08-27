import React, { useEffect, useState } from "react";
import cn from "classnames";
import { useTranslation } from "react-i18next";

import {
  NewTable,
  NewTableData,
  NewTableRow,
  Column,
} from "components/newTable";
import { useCurrencyEventContext } from "contexts/currency-event-context";
import { formatCurrency } from "utils";

import Arrow from "assets/icons/arrowDown.svg?react";

import ActionButton from "../actionButton";
import CopyToClipboard from "../copyToClipboard";

import "./styles.css";

const PromotionalCodeTable = ({
  code,
  linkEvent,
  openCodeDrawer,
  openPromoterDrawer,
  isLoading,
  handleDeleteDiscountCode,
}) => {
  const { t } = useTranslation();
  const { currency } = useCurrencyEventContext();

  const [arrowPosition, setArrowPosition] = useState(null);
  const [actionColumnArrowPos, setActionColumnArrowPos] = useState(null);
  const [actionDropdownOpen, setActionDropdownOpen] = useState(null);
  const [sortedRows, setSortedRows] = useState(code?.discounts || []);

  const handleArrowClick = () => {
    setActionColumnArrowPos(null);
    const newPosition =
      arrowPosition === null ? "up" : arrowPosition === "up" ? "down" : null;
    setArrowPosition(newPosition);
  };

  const handleSortByStatusClick = () => {
    const newPosition =
      actionColumnArrowPos === null
        ? "up"
        : actionColumnArrowPos === "up"
        ? "down"
        : "up";

    setActionColumnArrowPos(newPosition);
  };

  const COLUMNS: Column[] = [
    {
      name: "",
      className: cn("promoCodeTitle", {
        "column-active": !actionColumnArrowPos,
      }),
      sorted: (
        <div className="header-content">
          {t("tickets:promotionalCode.promoCode")}
          <SortByButton
            disabled={actionColumnArrowPos || !arrowPosition}
            arrowPosition={arrowPosition}
            handleArrowClick={handleArrowClick}
            dataTestId="promoCode-sortByCode-button"
          />
        </div>
      ),
    },
    {
      name: t("tickets:promotionalCode.discount"),
      textAlign: "center",
      width: "15%",
    },
    {
      name: t("tickets:promotionalCode.usedQuantity"),
      textAlign: "center",
      width: "20%",
    },
    {
      name: "",
      className: cn({ "column-active": actionColumnArrowPos }),
      textAlign: "center",
      width: "20%",
      sorted: (
        <div className="filter-content">
          {t("tickets:promotionalCode.status")}
          <SortByButton
            disabled={!actionColumnArrowPos}
            arrowPosition={actionColumnArrowPos || "up"}
            handleArrowClick={handleSortByStatusClick}
            dataTestId="promoCode-sortByStatus-button"
          />
        </div>
      ),
    },
    {
      name: t("tickets:promotionalCode.actions"),
      textAlign: "center",
      width: "86px",
    },
  ];

  useEffect(() => {
    if (!code?.discounts) return;

    if (actionColumnArrowPos) {
      setSortedRows(sortByKey(code.discounts, actionColumnArrowPos, "status"));
    } else if (arrowPosition) {
      setSortedRows(sortByKey(code.discounts, arrowPosition, "code"));
    } else {
      setSortedRows(code.discounts);
    }
    // eslint-disable-next-line
  }, [code?.discounts, arrowPosition, actionColumnArrowPos]);

  return (
    <NewTable
      hasPagination={code.discounts.length > 10}
      columns={COLUMNS}
      isLoading={isLoading}
      rows={sortedRows.map((item: any) => (
        <NewTableRow
          dataTestId="promoCode-openEditLine-button"
          key={item.id}
          onClick={() => openCodeDrawer(item.id)}
        >
          <NewTableData className="promoCode">
            <span className="d-flex align-items-center">
              <CopyToClipboard copy={item.code} />
              {item.code?.toUpperCase()}
            </span>
          </NewTableData>
          <NewTableData textAlign="center">
            <span>
              {item.type
                ? `${item.value}%`
                : formatCurrency(item.value, { currency })}
            </span>
          </NewTableData>
          <NewTableData textAlign="center">
            <span
              className={cn({
                "span-disabled": item.status?.toLowerCase() === "esgotado",
              })}
            >
              {`${item.used} / ${
                isNaN(item.amount) ? t("global:unlimited") : item.amount
              }`}
            </span>
          </NewTableData>
          <NewTableData textAlign="center">
            <span className={cn("tag", `tag-${item.status?.toLowerCase()}`)}>
              {t(
                `tickets:promotionalCode.statusCol.${item.status?.toLowerCase()}`
              )}
            </span>
          </NewTableData>
          <NewTableData className="rowAction" textAlign="center">
            <ActionButton
              item={item}
              linkEvent={linkEvent}
              dropdownOpen={actionDropdownOpen === item.code}
              setDropdownOpen={setActionDropdownOpen}
              openPromoterDrawer={openPromoterDrawer}
              handleDeleteDiscountCode={handleDeleteDiscountCode}
            />
          </NewTableData>
        </NewTableRow>
      ))}
      empty={{
        text: t("tickets:promotionalCode.emptyTable.text"),
        button: t("tickets:promotionalCode.emptyTable.button"),
        onClick: () => openCodeDrawer(),
      }}
      isEmpty={!hasData(code?.discounts)}
    />
  );
};

const hasData = (data: Object[]) => {
  return data && data.length > 0 && Object.keys(data[0]).length > 0;
};

const SortByButton = ({
  arrowPosition,
  handleArrowClick,
  disabled,
  dataTestId,
}) => (
  <button
    className={cn("sort-arrow", {
      "arrow-down": arrowPosition === "down",
      "arrow-disabled": disabled,
    })}
    onClick={handleArrowClick}
    data-testid={dataTestId}
  >
    <Arrow />
  </button>
);

const sortByKey = (array: any[], direction: "up" | "down", key: string) => {
  return [...array].sort(function (a, b) {
    const codeA = a[key].toLowerCase();
    const codeB = b[key].toLowerCase();

    if (codeA < codeB) {
      return direction === "up" ? -1 : 1;
    }
    if (codeA > codeB) {
      return direction === "up" ? 1 : -1;
    }
    return 0;
  });
};

export default PromotionalCodeTable;
