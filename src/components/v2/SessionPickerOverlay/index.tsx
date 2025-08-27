import React from "react";
import cn from "classnames";
import { useTranslation } from "react-i18next";

import "./styles.css";

interface Props {
  isOpen: boolean;
  onSessionSelect: (session: any) => void;
  selectedDate: {
    day: string;
    sessions: {
      id: number;
      startTime: string;
      endTime: string;
    }[];
  };
  className?: string;
  hasSelectionCheckbox?: boolean;
  selectedSessions?: number[];
}

const SessionPickerOverlay = ({
  isOpen,
  onSessionSelect,
  selectedDate,
  className = undefined,
  hasSelectionCheckbox = false,
  selectedSessions = [],
}: Props) => {
  const { t } = useTranslation("tickets", {
    keyPrefix: "courtesies.modalForm",
  });

  return (
    isOpen && (
      <div className={cn(className, "session-picker-overlay")}>
        <span className="session-picker-description">
          {t("datepicker.sessions")} {selectedDate.day.slice(-2)}
        </span>
        {selectedDate.sessions.map((session) => (
          <button
            key={session.id}
            type="button"
            onClick={() => onSessionSelect(session)}
          >
            {hasSelectionCheckbox && (
              <input
                type="checkbox"
                checked={!!selectedSessions.find((id) => id === session.id)}
                onChange={(e) => {
                  e.stopPropagation();
                  onSessionSelect(session);
                }}
              />
            )}
            {session.startTime} - {session.endTime}
          </button>
        ))}
      </div>
    )
  );
};

export default SessionPickerOverlay;
