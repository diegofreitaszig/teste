import React from "react";
import { FieldErrors } from "react-hook-form";
import { TFunction } from "i18next";

import FormHeader from "../../../v2/FormHeader";
import CalendarIcon from "../../../../assets/icons/calendar-clock.svg?react";

import SessionFilter, {
  parseResponseToExpectedFormat,
} from "components/v2/SessionFilter";
import { FormData } from "../types";
import { Session } from "services/sessions";

import "./styles.css";

interface Props {
  sessions: Session[];
  setValue: (
    name: string,
    value: number[],
    options?: { shouldDirty: boolean }
  ) => void;
  errors?: FieldErrors<FormData>;
  defaultSelected?: number[];
  t: TFunction<"tickets">;
}

const SessionPickerForm: React.FC<Props> = ({
  sessions,
  setValue,
  errors,
  t,
  defaultSelected = [],
}) => (
  <div className="session-form-container" id="lot-drawer-sessions">
    <FormHeader
      title={t("sessions.title")}
      description={t("sessions.description")}
      icon={<CalendarIcon />}
      fill
    />

    <div className="session-form">
      <span className="session-picker-label">
        <span>*</span>
        {t("sessions.sessions")}
      </span>
      <SessionFilter
        className="session-picker-input-form"
        blue={false}
        isInDrawer
        sessions={parseResponseToExpectedFormat(sessions)}
        filterSessions={(selectedSessions) =>
          setValue("sessions", selectedSessions, { shouldDirty: true })
        }
        defaultSelected={defaultSelected}
        error={errors?.sessions ? t(errors.sessions.message) : undefined}
        totalSessions={
          sessions.flatMap((dayWithSessions) => dayWithSessions.sessions).length
        }
      />
    </div>
  </div>
);

export default SessionPickerForm;
