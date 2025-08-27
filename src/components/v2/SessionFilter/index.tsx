import React, { useEffect, useState } from "react";
import cn from "classnames";
import { useTranslation } from "react-i18next";

import CalendarTime from "assets/icons/calendarTime.svg?react";
import ChevronDown from "assets/icons/ChevronDown.svg?react";
import Close from "assets/icons/close.svg?react";

import useHandleOutsideClick from "hooks/useHandleOutsideClick";

import { capitalizeFirstWord } from "utils/str-format";

import { DatePicker } from "components/v2/DatePicker";
import SessionPickerOverlay from "components/v2/SessionPickerOverlay";

import { parseResponseToExpectedFormat } from "./utils";

import "./styles.css";

interface Props {
  sessions: {
    day: string; // must be in the format "YYYY-MM-DD"
    sessions: {
      id: number;
      startTime: string; // must be in the format "HH:mm"
      endTime: string; // must be in the format "HH:mm"
    }[];
  }[];
  filterSessions: (sessions: number[]) => void;
  className?: string;
  isInDrawer?: boolean;
  blue?: boolean;
  defaultSelected?: number[];
  hasClearAll?: boolean;
  size?: "small" | "default";
  error?: string;
  totalSessions?: number;
  wrapperClassName?: string;
}

const SessionFilter = ({
  sessions,
  filterSessions,
  className = undefined,
  wrapperClassName = undefined,
  defaultSelected = undefined,
  isInDrawer = false,
  hasClearAll = true,
  blue = true,
  size = "default",
  error = undefined,
  totalSessions = 0,
}: Props) => {
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);

  const [isSessionPickerOpen, setIsSessionPickerOpen] = useState(false);
  const [selectedSessions, setSelectedSessions] = useState([]);

  useEffect(() => {
    if (defaultSelected) setSelectedSessions(defaultSelected);
  }, [defaultSelected]);

  const { t } = useTranslation(["tickets"], {
    keyPrefix: "courtesies",
  });

  const onSessionPickerClick = () => {
    if (isCalendarOpen) {
      setIsCalendarOpen(false);
      setIsSessionPickerOpen(false);

      filterSessions(selectedSessions);
      return;
    }
    setIsCalendarOpen(true);
  };

  const ref = useHandleOutsideClick(() => {
    setIsCalendarOpen(false);
    setIsSessionPickerOpen(false);
    if (isSessionPickerOpen) {
      filterSessions(selectedSessions);
    }
  });

  const toggleSessionSelection = (session: {
    id: number;
    endTime: string;
    startTime: string;
  }) => {
    if (selectedSessions.find((id) => id === session.id)) {
      setSelectedSessions(selectedSessions.filter((id) => id !== session.id));
      return;
    }
    setSelectedSessions([...selectedSessions, session.id]);
  };

  return (
    <div ref={ref} className={cn("session-filter-wrapper", wrapperClassName)}>
      <button
        className={cn("session-filter-input", className, {
          "session-filter-active": isCalendarOpen || isSessionPickerOpen,
          "session-filter-selected": blue && selectedSessions.length > 0,
          "session-filter-error": !!error,
          "session-filter-small": size === "small",
        })}
        onClick={onSessionPickerClick}
        data-testid="courtesies-session-filter-button"
        type="button"
      >
        <div>
          <CalendarTime />
          {(selectedSessions.length === 0 && !isCalendarOpen) ||
          totalSessions === selectedSessions.length ? (
            <span>{t("sessionFilter.all")}</span>
          ) : (
            <span>
              {t("sessionFilter.selected")} ({selectedSessions.length})
            </span>
          )}
        </div>

        <div>
          {hasClearAll && selectedSessions.length > 0 && (
            <button
              className="session-filter-clear-btn"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedSessions([]);
                filterSessions([]);
              }}
            >
              <Close />
            </button>
          )}

          <ChevronDown className={cn({ "icon-open": isCalendarOpen })} />
        </div>
      </button>

      {error && (
        <span className="session-filter-error-message">
          {capitalizeFirstWord(error)}
        </span>
      )}
      <div className="desktop">
        <DatePicker
          isOpen={isCalendarOpen}
          onChange={(date) => {
            const selectedDate = date.toISOString().split("T")[0];
            setSelectedDate(
              sessions.find((session) => session.day === selectedDate)
            );

            setIsSessionPickerOpen(true);
          }}
          className={cn(!isInDrawer && "session-filter-calendar")}
          highlightDates={sessions.map((session) => {
            const [year, month, day] = session.day.split("-").map(Number);
            return new Date(year, month - 1, day);
          })}
        />
      </div>
      <div className="mobile">
        <DatePicker
          isOpen={isCalendarOpen}
          onChange={(date) => {
            const selectedDate = date.toISOString().split("T")[0];
            setSelectedDate(
              sessions.find((session) => session.day === selectedDate)
            );

            setIsCalendarOpen(false);
            setIsSessionPickerOpen(true);
          }}
          className={cn(!isInDrawer && "session-filter-calendar")}
          highlightDates={sessions.map((session) => {
            const [year, month, day] = session.day.split("-").map(Number);
            return new Date(year, month - 1, day);
          })}
        />
      </div>

      <SessionPickerOverlay
        isOpen={isSessionPickerOpen && selectedDate}
        className={
          isInDrawer ? "session-picker-filter--drawer" : "session-picker-filter"
        }
        onSessionSelect={toggleSessionSelection}
        selectedDate={selectedDate}
        hasSelectionCheckbox
        selectedSessions={selectedSessions}
      />
    </div>
  );
};

export default SessionFilter;

export { parseResponseToExpectedFormat };
