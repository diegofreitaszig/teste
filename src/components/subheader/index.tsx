import React, { useEffect } from "react";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { capitalizeEachFirstWord, capitalizeFirstWord } from "utils/str-format";
import { useCurrencyEventContext } from "contexts/currency-event-context";

import "./styles.css";

const IngressoHeader = ({
  position,
  evento,
}: {
  position: number;
  evento: string | number;
}) => {
  const { t } = useTranslation("components", { keyPrefix: "subheader" });
  const { eventVersion } = useCurrencyEventContext();

  useEffect(() => {
    changeState(position, eventVersion);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [position, eventVersion]);

  return (
    <div className="col" id="subheader">
      <ul className="nav nav-tabs nav-overflow header-tabs">
        <li className="nav-item">
          <NavLink
            to={`/tickets/ingressos/evento?event_id=${evento}`}
            className="nav-link text-nowrap subheader-item"
            onClick={() => changeState(0)}
          >
            {capitalizeFirstWord(t("tickets"))}
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink
            to={`/tickets/courtesies?event_id=${evento}`}
            className="nav-link text-nowrap subheader-item"
            onClick={() => changeState(1)}
          >
            {capitalizeEachFirstWord(t("courtesies"))}
          </NavLink>
        </li>
        {eventVersion === 1 && (
          <li className="nav-item">
            <NavLink
              to={`/tickets/ingressos/grupos/evento?event_id=${evento}`}
              className="nav-link text-nowrap subheader-item"
              onClick={(e) => changeState(2)}
            >
              {t("passport")}
            </NavLink>
          </li>
        )}
        <li className="nav-item">
          <NavLink
            to={`/tickets/ingressos/codigos/evento?event_id=${evento}`}
            className="nav-link text-nowrap subheader-item"
            onClick={(e) => changeState(3, eventVersion)}
          >
            {t("promo")}
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink
            to={`/tickets/ingressos/comissarios/evento?event_id=${evento}`}
            className="nav-link text-nowrap subheader-item"
            onClick={(e) => changeState(4, eventVersion)}
          >
            {t("promoters")}
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink
            to={`/tickets/ingressos/SortingOfSectors/evento?event_id=${evento}`}
            className="nav-link text-nowrap subheader-item"
            onClick={(e) => changeState(5, eventVersion)}
          >
            {t("sortSectors")}
          </NavLink>
        </li>
        <li>
          <NavLink
            to={`/tickets/ingressos/localizadores/evento?event_id=${evento}`}
            className="nav-link text-nowrap subheader-item"
            onClick={(e) => changeState(6, eventVersion)}
          >
            {t("locators")}
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export const changeState = (value: number, eventVersion = 1) => {
  let item = document.getElementsByClassName("subheader-item");

  if (eventVersion === 2 && value > 2) {
    value = value - 1;
  }

  for (let i = 0; i < item.length; i++) {
    item[i].classList.remove("active");
  }
  item[value].classList.add("active");
  return value;
};

export default IngressoHeader;
