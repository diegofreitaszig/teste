import React, { useEffect, useState } from "react";
import { ImageHandlerService } from "services/image-handler";
import PropTypes from "prop-types";
import "./style.css";
import EventStatus from "components/eventStatusBadge";
import More from "../../../../assets/icons/more_vertical.svg?react";
import { useTranslation } from "react-i18next";

import Building from "../../../../assets/icons/building.svg?react";
import DefaultCalendar from "../../../../assets/icons/calendar_date.svg?react";
import SessionCalendar from "../../../../assets/icons/calendar_session.svg?react";
import Location from "../../../../assets/icons/location.svg?react";
import OnlineLocation from "../../../../assets/icons/online_location.svg?react";
import { Link } from "react-router-dom";
import { isSameDay } from "date-fns";

EventCard.propTypes = {
  event: PropTypes.object,
};

export default function EventCard({
  event,
  index,
  onClickDots,
  onMouseEnterDots,
  isAdmin = true,
}) {
  const { t, i18n } = useTranslation();
  const [dateRangeText, setDateRangeText] = useState("");
  const {
    thumb,
    vertical_banner,
    event_status,
    name,
    organization_name,
    ingressosVendidos,
    ingressosDisponiveis,
    is_online,
    location,
    city,
    has_sessions,
    start_date,
    end_date,
    organization_id,
  } = event;

  function formatDateRange(startDate, endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);

    // Função personalizada para formatar datas, deixando apenas o mês em uppercase
    const formatDate = (date, withYear = false) => {
      const options = { day: "2-digit", month: "short" };
      if (withYear) options.year = "numeric";

      const parts = new Intl.DateTimeFormat(
        i18n.language,
        options
      ).formatToParts(date);
      const day = parts.find((p) => p.type === "day").value;
      const month = parts.find((p) => p.type === "month").value.toUpperCase();
      const monthName = month.replace(".", "");
      const preposition = i18n.language === "en-US" ? "of" : "de";
      const year = withYear ? parts.find((p) => p.type === "year").value : null;

      return withYear
        ? `${day} ${monthName} ${preposition} ${year}`
        : `${day} ${monthName}`;
    };

    const formattedStart = formatDate(start);
    const formattedEnd = formatDate(end);
    const formattedEndFull = formatDate(end, true);

    if (isSameDay(start, end)) {
      setDateRangeText(formattedEndFull);
    } else {
      setDateRangeText(
        `${formattedStart} - ${formattedEnd} ${formattedEndFull.slice(-7)}`
      );
    }
  }

  const returnLocation = () => {
    if (is_online) {
      return (
        <div className="event-info-span">
          <OnlineLocation />
          <span>Evento online</span>
        </div>
      );
    } else {
      return (
        <div className="event-info-span">
          <Location />
          <span>{location?.length ? location : city}</span>
        </div>
      );
    }
  };

  const returnDate = () => {
    if (has_sessions) {
      return (
        <div className="event-info-span event-info-date">
          <SessionCalendar />
          <span>{dateRangeText} </span>
        </div>
      );
    } else {
      return (
        <div className="event-info-span event-info-date">
          <DefaultCalendar />
          <span>{dateRangeText}</span>
        </div>
      );
    }
  };

  useEffect(() => {
    formatDateRange(start_date, end_date);
    // eslint-disable-next-line
  }, [i18n.language, start_date, end_date]);
  return (
    <div className="w-100">
      <div className="event-card-container" key={index.toString()}>
        <div className="status-more-left">
          <EventStatus status={event_status} />
          <More
            onClick={(e) => onClickDots(e, index)}
            onMouseEnter={onMouseEnterDots(true)}
          />
        </div>

        <div className="card-title-group">
          <div
            className="event-img-card"
            style={{
              backgroundImage: `url(${ImageHandlerService.getImageFromUrl(
                vertical_banner ?? thumb,
                {
                  format: "webp",
                  quality: 50,
                  resize: {
                    width: 100,
                    fit: "contain",
                  },
                },
                "logo-pocket.jpg"
              )})`,
            }}
          />
          <div className="event-info-group">
            <p className="event-title">{name}</p>
            <div className="event-infos">
              {returnDate()}
              {returnLocation()}
              {isAdmin && (
                <Link
                  to={`/organizacao?org_id=${organization_id}`}
                  className="event-info-span-organization"
                >
                  <Building />
                  <span>{organization_name}</span>
                </Link>
              )}
            </div>
          </div>
        </div>

        <hr className="event-card-hr" />
        <div className="event-sales-status-group">
          <div className="event-sales-group">
            <div className="event-sales-percent">
              {t("events:eventList.sold", {
                count: ingressosVendidos,
              })}
              {`${ingressosVendidos}/${ingressosDisponiveis}`}
              <span>
                {ingressosDisponiveis === 0
                  ? 0
                  : ((ingressosVendidos / ingressosDisponiveis) * 100).toFixed(
                      2
                    )}
                %
              </span>
            </div>
            <div className="progress progress-sm">
              <div
                className="progress-bar"
                role="progressbar"
                style={{
                  width: `${
                    ingressosDisponiveis === 0
                      ? 0
                      : (
                          (ingressosVendidos / ingressosDisponiveis) *
                          100
                        ).toFixed(2)
                  }%`,
                }}
                aria-label="0"
                aria-valuenow="29"
                aria-valuemin="0"
                aria-valuemax="100"
              />
            </div>
          </div>

          <EventStatus className="status-more-right" status={event_status} />
          <More
            data-testid="open-event-actions-button"
            onClick={(e) => onClickDots(e, index)}
            className="status-more-right"
            onMouseEnter={onMouseEnterDots(true)}
          />
        </div>
      </div>
    </div>
  );
}
