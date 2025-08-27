// import Loading from 'components/loading';
import React, { useEffect, useMemo, useState } from "react";

// Components
import EventCreateSide from "./event-create-side";

// Components-steps
import Loading from "components/loading";
import { useTranslation } from "react-i18next";
import { EventCreateProvider, useCreateEvent } from "./event-create-context";
import BasicInformation from "./event-create-steps/basic-info";
import { DaysAndSessions } from "./event-create-steps/days-sessions";
import { Description } from "./event-create-steps/description";
import PublishedEvent from "./event-create-steps/event-create-published";
import { useCreateEventHelpers } from "./event-create-steps/hooks/createEventHelpers";
import PricesAndAmounts from "./event-create-steps/prices-amounts";
import SalesSettings from "./event-create-steps/sales-settings";
import SectorsInformation from "./event-create-steps/sectors-info";
import { Tooltip } from "components/tooltip-new";

const NextStepBtn = ({
  formId,
  continueBtnType,
  continueBtnOnClick,
  continueBtnText,
}) => {
  return (
    <button
      className="btn btn-primary float-right btn-white"
      style={{ width: "100%" }}
      form={formId}
      type={continueBtnType}
      onClick={continueBtnOnClick}
    >
      {continueBtnText}
    </button>
  );
};

const EventCreate = () => {
  const { useForm, formError } = useCreateEvent();
  const { watch } = useForm;
  const hasSessions = watch("dates.has_sessions");
  const { tab } = useCreateEvent();
  const [stepBooleans] = useState({
    step1: false,
    step2: false,
    step3: false,
    step4: false,
  });

  const { t } = useTranslation("events");
  const continueText = t("events:createEvent.continueBtn");
  const publishText = t("events:createEvent.publish");

  const { continueBtnText, continueBtnType, formId } = useMemo(() => {
    /**
     * @type {Record<import("./event-create-context").NavigationTab,
     * { continueBtnType: "button" | "submit", continueBtnText: string, formId?: string }>}
     *  */
    const tabs = {
      basicInfo: {
        continueBtnType: "button",
        continueBtnText: continueText,
      },
      description: {
        continueBtnType: "button",
        continueBtnText: continueText,
        formId: undefined,
      },
      sectors: {
        continueBtnType: "button",
        continueBtnText: continueText,
        formId: undefined,
      },
      salesSettings: {
        continueBtnType: "button",
        continueBtnText: continueText,
        formId: undefined,
      },
      pricesAndAmount: {
        continueBtnType: "button",
        continueBtnText: continueText,
        formId: "form-prices-amount",
      },
      daysAndSessions: {
        continueBtnText: publishText,
        continueBtnType: "submit",
        formId: "form-sessions",
      },
    };
    return (
      tabs[tab] ?? {
        continueBtnType: "button",
        continueBtnText: continueText,
      }
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab, hasSessions]);

  const { getNavigationCallbacks } = useCreateEventHelpers();

  const { backButtonOnClick, continueBtnOnClick } = getNavigationCallbacks();

  const [data] = useState({
    accept: false,
    categories: [],
    dates: {
      start_date: "",
      end_date: "",
      sails_limit: "",
      start_hour: "",
      end_hour: "",
      sails_limit_hour: "",
    },
    datesArr: [],
    sectors: [{ name: "Geral" }],
    lots: [{ name: "1º Lote" }],
    location: {
      name: "",
      street: "",
      neighborhood: "",
      number: "",
      city: "",
      state: "",
      zip_code: "",
      complement: "",
      formatted_address: "",
    },
    locations: [],
    dateLocations: [],
    ticketTypes: [
      { name: "Inteira", discount: 0 },
      { name: "Meia", discount: 50 },
    ],
    event: {
      hasTickets: 1,
      organization_id: null,
      categories: [
        { position: 1, mainCategory: 0, sub: [] },
        { position: 2, mainCategory: 0, sub: [] },
      ],
      age_range: 18,
      name: "",
      description: "",
      banner: "",
      thumb: "",
      tags: [],
      taxes: "Repassar",
      is_public: 1,
      is_online: 0,
      slug: "",
      ticket_nomenclature: "Ingresso",
      user_id: "",
      link_other: "",
      communication_channel_type: "",
      communication_channel: "",
      currency: "",
      timezone: "",
    },
    sponsors: [],
  });

  useEffect(() => {
    document.getElementById("loading").classList.add("esconde");
  }, []);

  return (
    <>
      <Loading title="Aguarde..." />
      {tab !== "publishedEvent" && (
        <div className="row" style={{ marginLeft: "0px", marginRigh: "0px" }}>
          <div className="col-md-12 col-lg-3">
            <EventCreateSide />
          </div>
          <div
            className={
              tab === "publishedEvent"
                ? "col-md-12 col-lg-9 d-flex align-items-center"
                : "col-md-12 col-lg-9"
            }
            style={{ paddingBottom: "80px" }}
          >
            {tab === "basicInfo" && (
              <BasicInformation
                event={data.event}
                location={data.location}
                dates={data.dates}
                sponsors={data.sponsors}
                stepCheck={stepBooleans.step1}
                accept={data.accept}
              />
            )}
            {tab === "description" && <Description />}
            {tab === "sectors" && (
              <SectorsInformation
                sectors={data.sectors}
                lots={data.lots}
                ticketTypes={data.ticketTypes}
                stepCheck={stepBooleans.step2}
              />
            )}
            {tab === "salesSettings" && (
              <SalesSettings
                dates={data.datesArr}
                stepCheck={stepBooleans.step3}
              />
            )}
            {tab === "pricesAndAmount" && (
              <PricesAndAmounts
                sectors={data.sectors}
                datesLocations={data.dateLocations}
                event={data.event}
                stepCheck={stepBooleans.step4}
              />
            )}
            {tab === "daysAndSessions" && <DaysAndSessions />}
          </div>
        </div>
      )}
      {tab === "publishedEvent" && (
        <>
          <PublishedEvent />
        </>
      )}

      {/* Finalização do evento / Barra de termos de uso */}
      {tab !== "publishedEvent" && (
        <div
          className="content mt-3"
          id="event-accept"
          style={{ zIndex: tab === "daysAndSessions" ? "0" : "10" }}
        >
          <div className="form-row justify-content-between align-items-center">
            <div className="col-md-3">
              <button
                className="btn btn-primary float-right btn-white-border"
                style={{ width: "100%" }}
                onClick={backButtonOnClick}
              >
                {tab === "basicInfo" ? "Sair" : "Voltar"}
              </button>
            </div>
            <div className="col-md-3">
              {continueBtnType === "submit" ? (
                !!formError ? (
                  <Tooltip text={formError}>
                    <button
                      className="btn btn-primary float-right btn-white"
                      style={{ width: "100%" }}
                      form={formId}
                      disabled={!!formError}
                    >
                      {continueBtnText}
                    </button>
                  </Tooltip>
                ) : (
                  <button
                    className="btn btn-primary float-right btn-white"
                    style={{ width: "100%" }}
                    form={formId}
                    type={"submit"}
                  >
                    {continueBtnText}
                  </button>
                )
              ) : (
                <NextStepBtn
                  continueBtnType={"button"}
                  continueBtnText={continueBtnText}
                  continueBtnOnClick={continueBtnOnClick}
                />
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

const Wrapper = () => {
  return (
    <EventCreateProvider>
      <EventCreate />
    </EventCreateProvider>
  );
};

export default Wrapper;
