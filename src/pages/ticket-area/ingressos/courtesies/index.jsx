import { faEllipsisV } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { format } from "date-fns";
import React, { Fragment, useEffect, useState } from "react";
import { Card, Container, Row } from "react-bootstrap";
import { useHistory } from "react-router-dom";
import Select, { components } from "react-select";
import Swal from "sweetalert2";
import cn from "classnames";
import { useTranslation } from "react-i18next";

import Badge from "components/badge";
import EmptyData from "components/empty-data";
import Loading from "components/loading";
import Pagination from "components/Pagination";
import IngressoHeader from "components/subheader";
import PageHeader from "components/v2/PageHeader";
import ButtonContained from "components/buttonContained";
import SessionFilter, {
  parseResponseToExpectedFormat,
} from "components/v2/SessionFilter";

import InvalidTicket from "assets/icons/invalidTicket.svg?react";
import PaperPlane from "assets/icons/paper-plane.svg?react";
import Download2 from "assets/icons/download.svg?react";
import ValidTicket from "assets/icons/validTicket.svg?react";
import ChevronDown from "assets/icons/ChevronDown.svg?react";

import formatDateRange from "utils/date-range-formatter";
import { getSessions } from "services/sessions";
import New_api from "services/NewApi";

import ModalCourtesyGenerator from "./modalCourtesyGenerator";

import "./styles.css";

const builderTicketUrl = import.meta.env.VITE_TICKET_COURTESY_BUILDER_URL;

const switchStyles = {
  control: (control) => ({
    ...control,
    cursor: "pointer",
    boxShadow: "none",
    width: "100%",
    padding: "0.1rem",
    borderColor: "#D3D2D9 ",
    borderRadius: "0.5rem",
  }),
  placeholder: (placeholder) => ({
    ...placeholder,
    color: "#171719",
  }),
  option: (option, state) => ({
    ...option,
    color: !state.isSelected ? "#6e84a3" : "white",
    cursor: "pointer",
  }),
  singleValue: (singleValue) => ({
    ...singleValue,
    color: "#171719",
  }),
  dropdownIndicator: (dropdownIndicator) => ({
    ...dropdownIndicator,
    color: "#525059",
  }),
};

const DEFAULT_CURRENT_PAGE = 1;
const DEFAULT_PER_PAGE = 25;

const showOptionsDefault = { id: false };

export default function Courtesies() {
  // Params
  const history = useHistory();
  const params = new URLSearchParams(history.location.search);
  const event_id = params.get("event_id");

  // States
  const [courtesies, setCourtesies] = useState([]);
  const [slug, setSlug] = useState("");
  const [sectors, setSectors] = useState([
    {
      id: 0,
      label: "Todas",
      name: "event_sector_lot_id",
      value: [],
    },
  ]);
  const [loading, setLoading] = useState(true);
  const [isOpen, setOpen] = useState(false);
  const [sector, setSector] = useState(null);
  const [appliedFilters, setAppliedFilters] = useState(0);
  const [showOptions, setShowOptions] = useState(showOptionsDefault);
  const [filtersState, setFilters] = useState({
    event_sector_lot_id: "",
    nickname: "",
    by_text: "",
    email: "",
    full_attendee_name: "",
    session_ids: [],
  });
  const [pageConfig, setPageConfig] = useState({
    page: DEFAULT_CURRENT_PAGE,
    perPage: DEFAULT_PER_PAGE,
    currentPage: 0,
    lastPage: 0,
    amount: 0,
  });
  const [hasSessions, setHasSessions] = useState(false);
  const [sessions, setSessions] = useState([]);
  //
  const [isQrCodeStatic, setIsQrCodeStatic] = useState(true);

  // Functions
  const openModal = () => setOpen(true);
  const closeModal = (reload) => {
    setOpen(false);
    if (reload) courtesiesList(DEFAULT_CURRENT_PAGE, DEFAULT_PER_PAGE);
  };

  const {
    t,
    i18n: { language },
  } = useTranslation(["tickets", "global"], {
    keyPrefix: "courtesies",
  });
  const { t: globalTranslation } = useTranslation();

  const courtesiesList = (page, perPage, filters) => {
    const params = {
      page: page || pageConfig.page,
      per_page: perPage || pageConfig.perPage,
      ...(filters?.nickname && {
        nickname: filters?.nickname,
      }),
      ...(filters?.email && {
        email: filters?.email,
      }),
      ...(filters?.event_sector_lot_id && {
        event_sector_lot_id: filters?.event_sector_lot_id,
      }),
      ...(filters?.full_attendee_name && {
        full_attendee_name: filters?.full_attendee_name,
      }),
      ...(filters?.by_text && {
        by_text: filters?.by_text,
      }),
      ...(filters?.session_ids.length > 0 && {
        session_ids: filters?.session_ids,
      }),
    };

    setLoading(false);

    New_api.get(`/events/${event_id}/courtesies`, { params })
      .then((res) => {
        setPageConfig({
          page: res.data.meta.current_page,
          currentPage: res.data.meta.current_page,
          lastPage: res.data.meta.last_page,
          amount: res.data.meta.total,
          perPage: res.data.meta.per_page,
        });
        setIsQrCodeStatic(!!res.data.data[0]?.event?.allow_static_qr_code);
        setCourtesies(
          res.data.data.sort((a, b) => {
            if (a.created_at === b.created_at) {
              if (a.attendee_name === null && b.attendee_name !== null)
                return -1;
              if (a.attendee_name !== null && b.attendee_name === null)
                return 1;
              if (a.attendee_name === null && b.attendee_name === null)
                return 0;
              return a.attendee_name.localeCompare(b.attendee_name);
            } else {
              return 0;
            }
          })
        );
      })
      .catch(() =>
        Swal.fire({
          title: globalTranslation("global:errors.ops"),
          icon: "error",
          text: globalTranslation("global:errors.internalServerError"),
          confirmButtonText: globalTranslation("global:confirmButtonText"),
        })
      )
      .finally(() => setLoading(false));
  };

  const getSlug = () => {
    setLoading(true);
    New_api.get(`/events/${event_id}`, {
      params: { fields: ["slug", "has_sessions"] },
    })
      .then(async ({ data: { slug, has_sessions } }) => {
        setSlug(slug);
        if (has_sessions) {
          setHasSessions(true);
          const sessions = await getSessions(event_id);
          setSessions(sessions);
        }
      })
      .finally(() => setLoading(false));
  };

  const sendCourtesy = (id) => {
    Swal.fire({
      icon: "warning",
      title: t("alert.warningTitle"),
      text: t("alert.send.warningText"),
      showCancelButton: true,
      confirmButtonText: globalTranslation("global:yes"),
      cancelButtonText: globalTranslation("global:no"),
    }).then((result) => {
      if (result.isConfirmed) {
        setLoading(false);
        New_api.post(`/courtesies/${id}/send-mail`)
          .then(() => {
            setLoading(false);
            Swal.fire({
              title: t("alert.successTitle"),
              icon: "success",
              text: t("alert.send.successText"),
              confirmButtonText: globalTranslation("global:confirmButtonText"),
            });
          })
          .catch(() =>
            Swal.fire({
              title: globalTranslation("global:errors.ops"),
              icon: "error",
              text: globalTranslation("global:errors.internalServerError"),
              confirmButtonText: globalTranslation("global:confirmButtonText"),
            }).finally(() => setLoading(false))
          );
      }
    });
  };

  const listSectors = () => {
    New_api.get(`/events/${event_id}/event_sectors`).then(
      ({ data: { sectors } }) => {
        setSectors(
          sectors.map((sector) => ({
            name: "event_sector_lot_id",
            id: sector.id,
            value: sector?.event_sector_lots?.map(
              (event_sector_lot) => event_sector_lot.id
            ),
            label: sector.name,
          }))
        );
      }
    );
  };

  const downloadCourtesy = (courtesyCode) => {
    const code = Buffer.from(`${courtesyCode}$${event_id}`).toString("base64");
    window.open(`${builderTicketUrl}${code}`);
  };

  const uptadeStatusCourtesy = (id, status) => {
    Swal.fire({
      icon: "warning",
      title: t("alert.warningTitle"),
      text: t("alert.update.warningText"),
      showCancelButton: true,
      confirmButtonText: globalTranslation("global:yes"),
      cancelButtonText: globalTranslation("global:no"),
    }).then((result) => {
      if (result.isConfirmed) {
        setLoading(false);
        New_api.put(`/courtesies/${id}/change-status`, {
          status: !Boolean(status),
        })
          .then(() => {
            Swal.fire({
              title: t("alert.successTitle"),
              icon: "success",
              text: t("alert.update.successText"),
              confirmButtonText: t("alert.update.ok"),
            });
            courtesiesList();
          })
          .catch(() =>
            Swal.fire({
              title: globalTranslation("global:errors.ops"),
              icon: "error",
              text: globalTranslation("global:errors.internalServerError"),
              confirmButtonText: globalTranslation("global:confirmButtonText"),
            }).finally(() => setLoading(false))
          );
      }
    });
  };

  const handleFilter = () => {
    if (appliedFilters > 0) {
      setAppliedFilters(0);
      setSector(null);
      setFilters({
        event_sector_lot_id: "",
        nickname: "",
        by_text: "",
        email: "",
        full_attendee_name: "",
        session_ids: [],
      });
      courtesiesList(DEFAULT_CURRENT_PAGE, DEFAULT_PER_PAGE, {
        event_sector_lot_id: "",
        nickname: "",
        email: "",
        full_attendee_name: "",
        by_text: "",
        session_ids: [],
      });
    } else {
      let filterCounter = 0;
      filterCounter += filtersState.email !== "" ? 1 : 0;
      filterCounter += filtersState.event_sector_lot_id ? 1 : 0;
      filterCounter += filtersState.full_attendee_name !== "" ? 1 : 0;
      filterCounter += filtersState.nickname !== "" ? 1 : 0;
      filterCounter += filtersState.by_text !== "" ? 1 : 0;
      filterCounter += filtersState.session_ids.length > 0 ? 1 : 0;

      setAppliedFilters(filterCounter);
      courtesiesList(DEFAULT_CURRENT_PAGE, DEFAULT_PER_PAGE, filtersState);
    }
  };

  const updateField = (data) => {
    setAppliedFilters(0);
    setFilters({
      ...filtersState,
      [data.target.name]: data.target.value,
    });
  };

  const selectedSector = (sector) => {
    setAppliedFilters(0);
    setSector(sector);
    setFilters({
      ...filtersState,
      [sector.name]: sector.value,
    });

    courtesiesList(DEFAULT_CURRENT_PAGE, DEFAULT_PER_PAGE, {
      ...filtersState,
      [sector.name]: sector.value,
    });
  };

  const handleModalOptions = (id) => {
    if (showOptions[id]) {
      setShowOptions(showOptionsDefault);
    } else {
      setShowOptions(() => ({
        [id]: true,
      }));
    }
  };

  const filterSessions = (sessions) => {
    if (matchArrays(sessions, filtersState.session_ids)) return;

    setFilters((prevFilters) => ({ ...prevFilters, session_ids: sessions }));
    courtesiesList(DEFAULT_CURRENT_PAGE, DEFAULT_PER_PAGE, {
      ...filtersState,
      session_ids: sessions,
    });
  };

  useEffect(() => {
    courtesiesList();
    listSectors();
    getSlug();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Fragment>
      <PageHeader
        className="bg-white"
        title={t("header.title")}
        subtitle={t("header.text")}
      >
        <ButtonContained
          onClick={() => {
            openModal();
          }}
          className="primary-contained new-primary-contained"
          content={t("header.button")}
        />
      </PageHeader>
      <IngressoHeader position={1} evento={event_id} />
      {loading && <Loading title={t("loading") + "..."} />}
      <Container fluid>
        <Card className="mt-3 p-3">
          <Row className="pdv-sales-filters courtesy-filters">
            <input
              name="by_text"
              value={filtersState.by_text}
              className="form-control"
              onChange={updateField}
              onBlur={handleFilter}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  handleFilter();
                }
              }}
              placeholder={t("placeholders.nickname")}
            />

            {hasSessions ? (
              <SessionFilter
                filterSessions={filterSessions}
                sessions={parseResponseToExpectedFormat(sessions)}
              />
            ) : (
              <></>
            )}

            <Select
              value={sector}
              name="event_sector_lot_id"
              styles={switchStyles}
              className="col-4 p-0 sector-selector"
              onChange={selectedSector}
              placeholder={t("placeholders.sectors")}
              options={sectors}
              components={{
                IndicatorSeparator: () => null,
                DropdownIndicator,
              }}
            />
          </Row>
        </Card>
        <Card className="p-3">
          {courtesies.length > 0 ? (
            <div className="col-12 table-responsive">
              <div className="table-small-desktop">
                <table className="table-courtesy">
                  <thead className="table-header-courtesy">
                    <tr>
                      <th scope="col">{t("columns.status")}</th>
                      <th scope="col">{t("columns.attendeeName")}</th>
                      <th scope="col">{t("columns.email")}</th>
                      <th scope="col">{t("columns.sector")}</th>
                      {courtesies.some(
                        (courtesy) =>
                          courtesy?.session_id?.start_date &&
                          courtesy?.session_id?.end_date
                      ) && <th scope="col">{t("columns.session")}</th>}
                      <th scope="col" className="text-center">
                        {t("columns.quantity")}
                      </th>
                      <th scope="col">{t("columns.generatedAt")}:</th>
                      <th scope="col">{t("columns.code")}</th>
                      <th scope="col">{t("columns.description")}</th>
                      <th scope="col">{t("columns.generatedBy")}:</th>
                      <th scope="col">{t("columns.printedAt")}:</th>
                      <th scope="col">{t("columns.identifier")}</th>
                      <th scope="col">{t("columns.actions")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {courtesies.map((courtesy) => (
                      <tr className="table-row-courtesy" key={courtesy.id}>
                        <td className="table-cell-courtesy status-cell">
                          <Badge
                            status={
                              Boolean(courtesy.enabled) ? "success" : "danger"
                            }
                            text={t(
                              Boolean(courtesy.enabled) > 0
                                ? "status.active"
                                : "status.inactive"
                            )}
                          />
                        </td>
                        <td className="table-cell-courtesy">
                          {!!courtesy.attendee_name
                            ? `${courtesy.attendee_name} ${courtesy.attendee_lastname}`
                            : "-"}
                        </td>
                        <td className="table-cell-courtesy">
                          {courtesy.receiver_mail}
                        </td>
                        <td className="table-cell-courtesy">
                          {courtesy.event_sector_lot?.event_sector?.name}
                        </td>
                        {courtesy?.session_id?.start_date &&
                          courtesy?.session_id?.end_date && (
                            <td className="table-cell-courtesy">
                              {formatDateRange(
                                courtesy?.session_id?.start_date,
                                courtesy?.session_id?.end_date,
                                language
                              )}
                            </td>
                          )}
                        <td className="table-cell-courtesy cell-quantity">
                          {courtesy.amount}
                        </td>
                        <td className="table-cell-courtesy">
                          {courtesy.created_at
                            ? format(
                                new Date(courtesy.created_at),
                                "dd/MM/yyyy HH:mm:ss"
                              )
                            : "-"}
                        </td>
                        <td className="table-cell-courtesy">
                          {courtesy.order.token_ticket}
                        </td>
                        <td className="table-cell-courtesy">
                          {courtesy.description}
                        </td>
                        <td className="table-cell-courtesy">
                          {courtesy.user.name}
                        </td>
                        <td className="table-cell-courtesy">
                          {!!courtesy.printed_at
                            ? format(
                                new Date(courtesy.printed_at),
                                "dd/MM/yyyy HH:mm:ss"
                              )
                            : "-"}
                        </td>
                        <td className="table-cell-courtesy">
                          {courtesy.nickname}
                        </td>
                        <td className="table-cell-courtesy-actions">
                          <button
                            type="button"
                            className={cn(
                              "table-cell-courtesy-actions-button",
                              {
                                "table-cell-courtesy-actions-button--active":
                                  showOptions[courtesy?.id],
                              }
                            )}
                            onClick={() => handleModalOptions(courtesy?.id)}
                          >
                            <FontAwesomeIcon icon={faEllipsisV} />
                          </button>
                          <Actions
                            showOptions={showOptions}
                            handleModalOptions={handleModalOptions}
                            courtesy={courtesy}
                            t={t}
                            isQrCodeStatic={isQrCodeStatic}
                            sendCourtesy={sendCourtesy}
                            downloadCourtesy={downloadCourtesy}
                            uptadeStatusCourtesy={uptadeStatusCourtesy}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <Pagination
                pageConfig={pageConfig}
                parentFunction={courtesiesList}
                filters={filtersState}
              />
            </div>
          ) : (
            <EmptyData title={t("emptyData")} />
          )}
        </Card>
      </Container>
      <ModalCourtesyGenerator
        downloadCourtesy={downloadCourtesy}
        sendCourtesy={sendCourtesy}
        event_id={event_id}
        slug={slug}
        toggleFunction={{ isOpen, closeModal }}
        refresh={courtesiesList}
        hasSessions={hasSessions}
      />
    </Fragment>
  );
}

const DropdownIndicator = (props) => {
  return (
    components.DropdownIndicator && (
      <components.DropdownIndicator {...props}>
        <ChevronDown />
      </components.DropdownIndicator>
    )
  );
};

function matchArrays(arr1, arr2) {
  if (arr1.length !== arr2.length) {
    return false;
  }

  for (let i = 0; i < arr1.length; i++) {
    if (arr1[i] !== arr2[i]) {
      return false;
    }
  }

  return true;
}

const Actions = ({
  showOptions,
  handleModalOptions,
  courtesy,
  sendCourtesy,
  downloadCourtesy,
  uptadeStatusCourtesy,
  t,
  isQrCodeStatic,
}) => (
  <div
    className={cn("table-cell-courtesy-actions-wrapper", {
      "table-cell-courtesy-actions-wrapper-visible": showOptions[courtesy?.id],
    })}
    onMouseLeave={handleModalOptions}
  >
    {isQrCodeStatic && (
      <>
        <button type="button" onClick={() => sendCourtesy(courtesy?.id)}>
          <PaperPlane stroke="#767380" />
          {t("options.send")}
        </button>
        <button type="button" onClick={() => downloadCourtesy(courtesy?.code)}>
          <Download2 />
          {t("options.download")}
        </button>
      </>
    )}

    <button
      type="button"
      onClick={() => uptadeStatusCourtesy(courtesy?.id, courtesy?.enabled)}
    >
      {!courtesy?.enabled ? (
        <Fragment>
          <ValidTicket />
          {t("options.activate")}
        </Fragment>
      ) : (
        <Fragment>
          <InvalidTicket />
          {t("options.deactivate")}
        </Fragment>
      )}
    </button>
  </div>
);
