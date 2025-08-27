import es from "date-fns/locale/es";
import en from "date-fns/locale/en-US";
import pt from "date-fns/locale/pt-BR";

import { format } from "date-fns";

const locales = {
  "en-US": en,
  "es-ES": es,
  "pt-BR": pt,
};

const getDateFormat = (language: string) =>
  language === "en-US" ? "MM/dd/yyyy" : "dd/MM/yyyy";

/**
 *
 * @param {'en-US' | 'es-ES' | 'pt-BR'} language
 * @param {boolean} showTime
 */
export const datepickerHelper = (language = 'pt-BR', showTime = false) => {
  const hourFormat = language === "en-US" ? "h:mm aa" : "HH:mm";
  const date = getDateFormat(language);
  const format = showTime ? `${date} - ${hourFormat}` : date;
  const locale = locales[language];
  return {
    dateFormat: format,
    locale,
    hourFormat,
  };
};

export const getFormattedDate = (date: Date, language: string) =>
  format(new Date(date), getDateFormat(language), {
    locale: locales[language],
  });
