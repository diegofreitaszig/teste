import React, { useEffect } from "react";
import New_api from "services/NewApi";

const currencySymbol = {
  BRL: "R$",
  USD: "$",
  EUR: "€",
};

/**
 * @typedef {Object} EventDetails
 * @property {number} hasSessions - Indicates whether the event has sessions.
 * @property {number} version - Indicates the version of the event.
 * @property {Date} end_date - Indicates the end date of the event.
 * @property {Date} created_at - Indicates the creation date of the event.
 */

/**
 * @typedef {Object} EventContextType
 * @property {string} eventId - The ID of the event.
 * @property {EventDetails} eventDetails - Details of the event.
 * @property {'BRL' | 'USD' | 'EUR'} currency - Details of the event.
 * @property {'R$' | '$' | '€'} currencySymbol - Details of the event.
 * @property {boolean} isLoading - Indicates whether data is loading.
 * @property {number} eventVersion - Indicates the version of the event.
 * @property {string} currencyDecimalSeparator - Indicates the decimal separator of the currency.
 */

/**
 * @type {EventContextType}
 */
const context = React.createContext({});
const defaultCurrency = import.meta.env.VITE_DEFAULT_CURRENCY;

export const CurrencyEventProvider = ({ children }) => {
  const [eventId, setEventId] = React.useState();
  const [isLoading, setIsLoading] = React.useState(true);
  const [eventDetails, setEventDetails] = React.useState({
    created_at: undefined,
    hasSessions: false,
    version: 1,
    end_date: undefined,
  });
  const [currency, setCurrency] = React.useState(defaultCurrency);
  const [eventVersion, setEventVersion] = React.useState(1);

  const getEventDetails = async (id) => {
    setIsLoading(true);
    try {
      const {
        data: { currency, created_at, version, has_sessions, end_date },
      } = await New_api.get(`/events/${id}`, {
        params: {
          fields: [
            "currency",
            "created_at",
            "version",
            "has_sessions",
            "end_date",
          ],
        },
      });

      if (currency) {
        setCurrency(currency);
      }

      if (version) {
        setEventVersion(version);
      }

      if (currency) {
        setCurrency(currency);
      }
      setEventDetails({
        created_at: created_at ? new Date(created_at) : new Date(),
        hasSessions: has_sessions,
        version,
        end_date: !!end_date ? new Date(end_date) : new Date(),
      });
    } catch {
    } finally {
      setIsLoading(false);
    }
  };
  const currencyDecimalSeparator = {
    BRL: ",",
    USD: ".",
    EUR: ",",
  };
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const event_id = urlParams.get("event_id");
    if (event_id !== eventId) {
      setEventId(event_id);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [window.location.pathname]);

  useEffect(() => {
    if (eventId) {
      getEventDetails(eventId);
    }
  }, [eventId]);
  return (
    <context.Provider
      value={{
        eventId,
        isLoading,
        currency,
        eventDetails,
        currencySymbol: currencySymbol[currency],
        eventVersion,
        currencyDecimalSeparator: currencyDecimalSeparator[currency],
      }}
    >
      {children}
    </context.Provider>
  );
};

/**
 * Custom hook to use event context.
 * @returns {EventContextType} The event context.
 */
export const useCurrencyEventContext = () => {
  const currencyEventContext = React.useContext(context);
  return currencyEventContext;
};
