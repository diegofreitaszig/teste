import React from "react";
import { useTranslation } from "react-i18next";

import ChevronRight from "../../assets/icons/chevronRight.svg?react";
import DupleChevronRight from "../../assets/icons/dupleChevronRight.svg?react";
import "./styles.css";

export function NewPagination({
  paginationConfig,
  nextPage,
  prevPage,
  setPage,
  startIndex,
  endIndex,
  setItemsPerPage,
}) {
  const { t } = useTranslation("components");
  const { perPage, total, firstPage, currentPage, lastPage } = paginationConfig;

  return (
    <div className="new-pagination-body d-flex align-items-center justify-content-between">
      <div className="new-pagination-perpage-settings d-flex justify-content-center align-items-center">
        <select
          className="new-pagination-select d-flex justify-content-center align-items-center"
          value={perPage}
          onChange={(e) => setItemsPerPage(e.target.value)}
        >
          <option value={10}>10</option>
          <option value={25}>25</option>
          <option value={50}>50</option>
          <option value={100}>100</option>
        </select>
        <p className="new-pagination-results-per-page">
          {t("pagination.results")}
        </p>
      </div>

      <div className="new-pagination-page-settings d-flex justify-content-center align-items-center">
        <p className="new-pagination-total">
          <strong>
            {startIndex + 1} - {endIndex}
          </strong>{" "}
          {t("pagination.newDisplaying")} {total}
        </p>
        <div className="new-pagination-settings-buttons d-flex justify-content-between align-items-center">
          <button
            className="rotate-icon new-pagination-icon-button d-flex justify-content-center align-items-center"
            disabled={currentPage === firstPage}
            onClick={() => setPage(1)}
          >
            <DupleChevronRight />
          </button>
          <button
            className="rotate-icon new-pagination-icon-button d-flex justify-content-center align-items-center"
            disabled={currentPage === firstPage}
            onClick={prevPage}
          >
            <ChevronRight />
          </button>
        </div>
        <p className="new-pagination-pages">
          <strong>
            {t("pagination.newPage")} {currentPage}{" "}
          </strong>
          {t("pagination.newDisplaying")} {lastPage}
        </p>
        <div className="new-pagination-settings-buttons d-flex justify-content-between align-items-center">
          <button
            className="new-pagination-icon-button d-flex justify-content-center align-items-center"
            disabled={currentPage === lastPage}
            onClick={nextPage}
          >
            <ChevronRight />
          </button>
          <button
            className="new-pagination-icon-button d-flex justify-content-center align-items-center"
            disabled={currentPage === lastPage}
            onClick={() => setPage(lastPage)}
          >
            <DupleChevronRight />
          </button>
        </div>
      </div>
    </div>
  );
}
