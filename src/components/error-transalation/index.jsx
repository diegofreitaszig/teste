import React from "react";
import { useTranslation } from "react-i18next";

export const ErrorTransalation = ({ error }) => {
  const { t } = useTranslation("errors");

  if (!error) {
    return null;
  }

  return <>{t(error)}</>;
};
