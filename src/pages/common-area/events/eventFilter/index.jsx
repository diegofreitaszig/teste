import React, { Fragment } from "react";
import { useTranslation } from "react-i18next";
import { DebounceInput } from "react-debounce-input";
import PropTypes from "prop-types";
import ButtonContained from "components/buttonContained";
import Filter from "../../../../assets/icons/filter.svg?react";
import Download2 from "../../../../assets/icons/download2.svg?react";
import Search from "../../../../assets/icons/search_icon.svg?react";
import "./style.css";

EventFilter.propTypes = {
  updateFilter: PropTypes.func.isRequired,
  downloadXlsx: PropTypes.func.isRequired,
  openModalFilter: PropTypes.func.isRequired,
};

export default function EventFilter({
  updateFilter,
  downloadXlsx,
  openModalFilter,
}) {
  const { t } = useTranslation();
  return (
    <div className="row">
      <div className="col-12 search-group">
        <div className="search-bar-container">
          <div className="search-filter-group">
            <div className="card-search d-flex">
              <Search />
              <DebounceInput
                minLength={2}
                debounceTimeout={300}
                className="input-custom"
                onChange={updateFilter}
                autoComplete="off"
                placeholder={t("events:eventList.searchInputPlaceholder")}
              />
            </div>
          </div>

          <div className="search-bar-btns">
            <ButtonContained
              className="secondary-outlined"
              onClick={() => openModalFilter()}
              content={
                <Fragment>
                  <Filter />
                  {t("events:eventList.buttons.advancedFilters")}
                </Fragment>
              }
            />
            <ButtonContained
              className="secondary-outlined export-btn"
              onClick={() => downloadXlsx()}
              content={
                <Fragment>
                  <Download2 stroke="#171719" />
                  <span className="export-btn-text">
                    {t("events:eventList.buttons.exportGeneralReport")}
                  </span>
                </Fragment>
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
}
