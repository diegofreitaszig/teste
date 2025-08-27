import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import cn from "classnames";

import { NewPagination } from "components/newPagination";
import { TableSkeleton } from "components/tableSkeleton";
import EmptyTable from "components/v2/Table/EmptyTable";

import usePagination from "hooks/usePagination";

import VoidTableIcon from "assets/icons/voidTable.svg?react";

import NewTableRow from "./NewTableRow";
import NewTableData from "./NewTableData";
import "./styles.css";

interface NewTableProps {
  rows: React.ReactNode[];
  columns: Column[];
  hasPagination?: boolean;
  className?: string;
  isLoading?: boolean;
  isEmpty?: boolean;
  empty?: {
    title?: string;
    text?: string;
    button?: string;
    onClick?: () => void;
  };
  emptyFilteredWarning?: string;
  tableFooter?: React.ReactNode;
  tableClassName?: string;
}

export interface Column {
  name: string;
  textAlign?: "left" | "center" | "right";
  className?: string;
  sorted?: React.ReactNode;
  width?: string;
}

function NewTable({
  rows,
  columns,
  hasPagination = false,
  className,
  isLoading = false,
  isEmpty = false,
  empty,
  tableFooter,
  emptyFilteredWarning,
  tableClassName,
}: NewTableProps) {
  const {
    paginationConfig,
    setTotal,
    nextPage,
    prevPage,
    setPage,
    setItemsPerPage,
    getPaginationIndex,
  } = usePagination();

  const { startIndex, endIndex } = getPaginationIndex();

  const { t } = useTranslation();

  useEffect(() => {
    setTotal(rows.length);
  }, [rows.length, setTotal]);

  if (!isLoading && isEmpty && empty) {
    return (
      <EmptyTable
        title={empty.title || t("global:emptyStateTitle")}
        text={empty.text}
        button={empty.button}
        onClick={empty.onClick}
      />
    );
  }

  const showEmptyWarning =
    rows.length === 0 && emptyFilteredWarning && !isLoading;

  return (
    <div className={cn("table-container", "table-with-overflow", className)}>
      <table
        className={cn("new-table", tableClassName, {
          "empty-new-table": showEmptyWarning,
        })}
      >
        <thead className="new-table-header">
          <tr>
            {columns.map((column, index) => (
              <th
                className={cn(
                  "new-table-column",
                  `text-align-${column.textAlign ?? "left"}`,
                  column.className
                )}
                key={index}
                style={{ width: column.width }}
              >
                {column.name}
                {column.sorted && column.sorted}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="new-table-body">
          {isLoading ? (
            <TableSkeleton columns={columns.length} rows={6} />
          ) : rows.length > 0 ? (
            rows.slice(startIndex, endIndex)
          ) : null}
        </tbody>
        {rows.length > 0 && tableFooter && (
          <tfoot className="new-table-footer">
            <tr>
              <td colSpan={columns.length} className="new-table-data w-100">
                {tableFooter}
              </td>
            </tr>
          </tfoot>
        )}
        {rows.length > 0 && hasPagination && (
          <tfoot className="new-table-footer">
            <tr>
              <td colSpan={columns.length} className="new-table-pagination">
                <NewPagination
                  paginationConfig={paginationConfig}
                  setItemsPerPage={setItemsPerPage}
                  nextPage={nextPage}
                  prevPage={prevPage}
                  setPage={setPage}
                  startIndex={startIndex}
                  endIndex={endIndex}
                />
              </td>
            </tr>
          </tfoot>
        )}
      </table>
      {showEmptyWarning && (
        <EmptyTable
          title={t("global:emptyFilteredWarning")}
          text={emptyFilteredWarning}
          icon={<VoidTableIcon />}
        />
      )}
    </div>
  );
}

export { NewTable, NewTableRow, NewTableData };
