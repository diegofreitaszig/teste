import { capitalizeFirstWord } from "utils/str-format";

export type LanguageOptions = "pt-BR" | "en-US" | "es-ES";

export const formatDate = (
  data: Date,
  language: LanguageOptions,
  displayYear?: boolean
) => {
  const formatted = new Intl.DateTimeFormat(language, {
    weekday: "long",
    day: "numeric",
    month: "long",
    ...(displayYear && { year: "numeric" }),
  }).format(data);
  return language === "pt-BR" ? capitalizeFirstWord(formatted) : formatted;
};

export const formattedHour = (data: Date, language: LanguageOptions) => {
  return new Intl.DateTimeFormat(language, {
    hour: "2-digit",
    minute: "2-digit",
  }).format(data);
};
