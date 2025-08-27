const CENTS_BASE = 100;

type Currency = "BRL" | "USD" | "EUR";

type FormatCurrencyOptions = {
  currency?: Currency;
  language?: string;
  isCents?: boolean;
  removeSymbol?: boolean;
};

type CurrencyFromInputOptions = {
  currency: Currency;
  language: string;
  removeSymbol: boolean;
};

const defaultValues: FormatCurrencyOptions = {
  language: "pt-BR",
  currency: "BRL",
  removeSymbol: false,
};

const currencySymbol: Record<Currency, string> = {
  BRL: "R$",
  USD: "$",
  EUR: "€",
};

const currencyLanguage: Record<Currency, string> = {
  BRL: "pt-BR",
  USD: "en-US",
  EUR: "es-ES",
};

export function convertFromCents(value: number): number {
  return Math.abs(value / CENTS_BASE);
}

export function convertToCents(value: number): number {
  return Math.round(value * CENTS_BASE);
}

const sanitizeBreakingSpaces = (value: string): string =>
  value
    .replace(/\xa0/g, " ")
    .replace(/\u202f/g, " ")
    .replace("-", "");

export const formatCurrency = (
  amount?: number,
  options?: FormatCurrencyOptions
): string => {
  if (amount === undefined) return formatCurrency(0, options);
  const isNegative = amount < 0;
  const value = options?.isCents ? convertFromCents(amount) : amount;
  const { currency = "BRL", removeSymbol } = { ...defaultValues, ...options };

  const formatter = new Intl.NumberFormat(
    currencyLanguage[currency] ?? "pt-BR",
    {
      style: "currency",
      currency,
    }
  );

  let result = sanitizeBreakingSpaces(formatter.format(value));
  if (removeSymbol) result = result.replace(/[^,.0-9-]+/, "");
  return isNegative ? `-${result}` : result;
};

export const currencyFromInput = (
  amount: string | number | null | undefined,
  options: CurrencyFromInputOptions
): string => {
  if (amount === undefined || amount === null) return "";
  if (typeof amount === "number")
    return currencyFromInput(amount.toString(), options);
  if (amount.trim() === "-") return "-0,00";

  const { currency = "BRL", removeSymbol } = options;
  const removeStrings = Number(amount.replace(/[^0-9-]/g, ""));

  let result = new Intl.NumberFormat(currencyLanguage[currency], {
    style: "currency",
    currency,
  }).format(removeStrings / CENTS_BASE);

  if (removeSymbol) result = result.replace(/[^,.0-9-]+/, "");

  return result;
};

export const getCurrencySymbol = (currency: Currency): string =>
  currencySymbol[currency];

type ValueFromCurrencyOptions = {
  integer?: boolean;
};

const sanitizeCurrencyValue = (value: string) => {
  return value
    .replace("R$", "")
    .replace("$", "")
    .replace("€", "")
    .replace(/\./g, "")
    .replace(",", ".");
};

export const valueFromCurrency = (
  value: string,
  options?: ValueFromCurrencyOptions
): number => {
  let result = 0;
  if (!value) return result;
  value = sanitizeCurrencyValue(value);
  if (options?.integer) {
    result = Number(value) * 100;
  } else {
    result = Number(value);
  }
  return result;
};
