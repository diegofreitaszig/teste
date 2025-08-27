import moment from "moment";
import "moment-timezone";

const originalTimeZone = import.meta.env.VITE_DEFAULT_TIMEZONE;

const defaultOptions = {
  locale: "pt-BR",
  shouldShowTime: false,
  timezone: "America/Sao_Paulo",
};

interface DateOptions {
  locale?: "pt-BR" | "en-US" | "es-ES";
  timezone?: string;
  shouldShowTime?: boolean;
}

export const dateFormatter = (date: Date, options?: DateOptions) => {
  const { locale, shouldShowTime, timezone } = {
    ...defaultOptions,
    ...options,
  };
  const originalDateTime = moment.tz(date, originalTimeZone);
  const convertedDateTime = originalDateTime.clone().tz(timezone);
  const hourFormat = locale === "en-US" ? "h:mm A" : "HH:mm";
  const dateFormat = locale === "en-US" ? "MM/DD/YYYY" : "DD/MM/YYYY";
  const format = shouldShowTime
    ? `${dateFormat} ${hourFormat}`
    : `${dateFormat}`;
  return moment(convertedDateTime).locale(locale).format(format);
};
