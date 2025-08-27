/* eslint-disable no-restricted-globals */
import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { BiLoaderAlt } from "react-icons/bi";
import Swal from "sweetalert2";

import ButtonContained from "components/buttonContained";
import EventAutomaticallyLotCheck from "components/event-automatically-lot-check";
import BatchManagerDrawer from "components/ingressos/BatchManagerDrawer";
import ModalSector from "components/ingressos/ModalSector";
import SectorTable from "components/ingressos/SectorTable";
import { TicketSessionsDrawerProvider } from "components/ingressos/SessionsDrawer";
import IngressoHeader from "components/subheader";
import EmptyScreen from "components/v2/EmptyScreen";
import SessionFilter, {
  parseResponseToExpectedFormat,
} from "components/v2/SessionFilter";
import PageHeader from "components/v2/PageHeader";

import { useTranslation } from "react-i18next";
import api from "services/api";
import New_api from "services/NewApi";
import { breakPoints } from "services/breakPoints";
import { COLORS, FONTS_SIZE, SPACINGS } from "services/constants";
import { useIngressosHelpers } from "./services";

export default function IngressosHooks() {
  const { loadTickets, loadTicketsFromOldApi, loadSessions } =
    useIngressosHelpers();
  // eslint-disable-next-line no-undef
  const windowJS = window;
  const urlParams = new URLSearchParams(windowJS.location.search);
  const eventId = urlParams.get("event_id");
  const [refetch, setRefetch] = React.useState(false);
  const [isOpen, setIsOpen] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [tickets, setTickets] = React.useState([]);

  const [lots, setLots] = React.useState([]);
  const [eventSettings, setEventSettings] = useState({});
  const [totalIngressos, setTotalIngressos] = React.useState({
    qty: 0,
    sold: 0,
    pending: 0,
    available: 0,
  });
  const [seatsCategories, setSeatsCategories] = React.useState([]);
  const [isEdit, setIsEdit] = React.useState(false);
  const [editSectorName, setEditSectorName] = React.useState();
  const [editSectorSeatsId, setEditSectorSeatsId] = React.useState();
  const [editSectorId, setEditSectorId] = React.useState();
  const [seatsEventKey, setSeatsEventKey] = React.useState();
  const [reload, setReload] = React.useState(false);
  const [automaticallyTurnsLots, setAutomaticallyTurnsLots] = React.useState();
  const { t } = useTranslation("tickets", { keyPrefix: "configuration" });
  const [availableSessions, setAvailableSessions] = useState([]);
  const [sessions, setSessions] = useState([]);

  const [managerDrawerOpen, setManagerDrawerOpen] = React.useState(undefined);
  const [editingValues, setEditingValues] = React.useState(undefined);
  const [isEditingTicket, setIsEditingTicket] = React.useState(false);
  const [endDate, setEndDate] = React.useState(null);

  useEffect(() => {
    New_api.get(`/events/${eventId}`, {
      params: {
        fields: [
          "automatically_turns_lots",
          "seats_integration_id",
          "end_date",
        ],
      },
    })
      .then(
        ({
          data: { automatically_turns_lots, seats_integration_id, end_date },
        }) => {
          setEndDate(end_date);
          setAutomaticallyTurnsLots(!!automatically_turns_lots);

          if (seats_integration_id) {
            setSeatsEventKey(seats_integration_id);

            return New_api.get(
              `/events/${seats_integration_id}/seats/categories`
            );
          }
        }
      )
      .then((res) => {
        if (res?.data) {
          setSeatsCategories(res.data);
        }
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const loadData = async () => {
    if (tickets.length === 0) {
      setIsLoading(true);
    }

    const { eventData, sectors } = await loadTickets(eventId, sessions);
    setEventSettings({
      hasSessions: eventData?.hasSessions ?? false,
      version: eventData?.version ?? 1,
    });
    if (eventData?.version === 1) {
      await loadTicketsFromOldApi({
        eventId,
        setTickets,
        setTotalIngressos,
      }).finally(() => {
        setIsLoading(false);
        setRefetch(false);
      });
    } else {
      setTickets(sectors);
      const totalIngressosMap = sectors
        .map((sectors) => sectors.tickets)
        .map((totalTickets) => {
          return totalTickets.map((lotes) => {
            return {
              qty: lotes.qty,
              sold: lotes.total_sold,
              pending: lotes.qty - lotes.total_available + lotes.total_sold,
            };
          });
        })
        .flat();
      let reduced = [];
      if (totalIngressosMap.length > 0) {
        reduced = totalIngressosMap.reduce((previusLote, currentLote) => {
          return {
            qty: previusLote.qty + currentLote.qty,
            sold: previusLote.sold + currentLote.sold,
            pending: previusLote.pending + currentLote.pending,
          };
        });
      }
      setTotalIngressos(reduced);
      setIsLoading(false);
      setRefetch(false);
    }
  };

  useEffect(() => {
    loadData();
    // eslint-disable-next-line
  }, [eventId, refetch, isOpen, reload, sessions]);

  useEffect(() => {
    if (eventSettings.hasSessions && eventSettings.version === 2) {
      loadSessions(eventId).then((sessions) => {
        setAvailableSessions(sessions);
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [eventSettings]);

  function editModal(isEdit, editSectorName, sectorSeatsId, sectorId) {
    setIsEdit(isEdit);
    setEditSectorId(sectorId);
    setEditSectorName(editSectorName);
    setEditSectorSeatsId(sectorSeatsId);
  }

  function handleLoading(loadingState, reloadState) {
    setIsLoading(loadingState);
    setReload(reloadState);
  }

  const openModalSetor = () => {
    api
      .get(`/lots/event/${eventId}`)
      .then((res) => {
        setLots(res.data);
      })
      .catch((error) => {
        Swal.fire({
          title: t("alert.title", { error: error.response.status }),
          icon: "error",
          text: t("alert.error-lots"),
        });
      })
      .finally(() => {
        setIsOpen(!isOpen);
      });
  };

  const onCreateSectorClick = () => {
    openModalSetor();
    editModal(false);
  };

  const getLotData = () => {
    if (!managerDrawerOpen) return undefined;
    return tickets
      .flatMap((sector) => sector.tickets)
      .find((lot) => lot.id === managerDrawerOpen.toString());
  };

  return (
    <>
      <PageHeader
        className="bg-white"
        title={t("header.title")}
        subtitle={t("header.text")}
      >
        <ButtonContained
          onClick={onCreateSectorClick}
          className="primary-contained new-primary-contained"
          content={t("header.button-text")}
        />
      </PageHeader>
      <IngressoHeader position={0} evento={eventId} />
      {isLoading || automaticallyTurnsLots === undefined ? (
        <LoadingContainer>
          <LoadingIcon color={COLORS.darkBlue} size={80} />
          <LoadingText>{t("loading")}...</LoadingText>
        </LoadingContainer>
      ) : (
        <PageContainer>
          <>
            <div
              className="d-flex align-items-center justify-content-start"
              style={{
                alignSelf: "self-start",
                marginLeft: "1rem",
                padding: "24px 0 12px",
              }}
            >
              {eventSettings.hasSessions && eventSettings.version === 2 ? (
                <SessionFilter
                  filterSessions={(sessionIds) => {
                    setSessions(sessionIds);
                  }}
                  sessions={parseResponseToExpectedFormat(availableSessions)}
                  totalSessions={availableSessions.length}
                />
              ) : (
                <></>
              )}

              {automaticallyTurnsLots !== undefined && (
                <EventAutomaticallyLotCheck
                  checked={automaticallyTurnsLots}
                  eventId={eventId}
                  onChange={setAutomaticallyTurnsLots}
                />
              )}
            </div>
            {tickets.length && tickets.length > 0 ? (
              <TicketSessionsDrawerProvider>
                <TicketsDataContainer className="container-fluid">
                  {tickets.map((sector) => (
                    <SectorTable
                      key={sector.id}
                      sectorData={sector}
                      eventSettings={eventSettings}
                      setRefetch={setRefetch}
                      refetch={refetch}
                      setReload={setReload}
                      isPassport={false}
                      editModal={editModal}
                      openModalSetor={openModalSetor}
                      setManagerDrawerOpen={setManagerDrawerOpen}
                      setEditingValues={setEditingValues}
                      setIsEditingTicket={setIsEditingTicket}
                      sessions={sessions}
                      availableSessions={availableSessions
                        .map((session) => session.sessions)
                        .flat()
                        .map((session) => session.id)}
                      sectorSeatsId={
                        sector.seats_category_id === "null"
                          ? null
                          : sector.seats_category_id
                      }
                      isAutomaticTurn={automaticallyTurnsLots}
                    />
                  ))}

                  {totalIngressos.available !== 0 && (
                    <TotalIngressosContainer className="col-12">
                      <QuantidadeTotalText className="col-6 col-md-3 pl-3 pl-md-5">
                        {t("total")}:
                      </QuantidadeTotalText>
                      <ValorTotalText className="col-6 col-md-5">{`${totalIngressos.sold} / ${totalIngressos.qty}`}</ValorTotalText>
                    </TotalIngressosContainer>
                  )}
                </TicketsDataContainer>
              </TicketSessionsDrawerProvider>
            ) : (
              <EmptyScreen
                title="Ainda não tem nada por aqui"
                description="Comece a criar e gerenciar os ingressos para seu evento"
                actionButton={{
                  label: "Criar setor",
                  onClick: onCreateSectorClick,
                }}
              />
            )}
          </>

          <ModalSector
            seatsEventKey={seatsEventKey}
            editSectorName={editSectorName}
            editSectorSeatsId={editSectorSeatsId}
            editSectorId={editSectorId}
            isEdit={isEdit}
            toggleFunction={{ isOpen, setIsOpen }}
            eventId={eventId}
            setRefetch={setRefetch}
            lotes={lots}
            tickets={tickets}
            seatsCategoriesList={seatsCategories}
            handleLoading={handleLoading}
          />

          <BatchManagerDrawer
            eventId={parseInt(eventId)}
            id={parseInt(managerDrawerOpen)}
            previousLoteData={getLotData()}
            toggleFunction={{
              isOpen: !!managerDrawerOpen,
              closeDrawer: () => {
                setManagerDrawerOpen(undefined);
                setEditingValues(undefined);
                if (isEditingTicket) {
                  setTimeout(() => {
                    setIsEditingTicket(false);
                  }, 400);
                }
              },
            }}
            endDate={endDate}
            hasSessions={eventSettings.hasSessions}
            setRefetch={setRefetch}
            isEditing={editingValues}
            isTicketEditing={isEditingTicket}
          />
        </PageContainer>
      )}
    </>
  );
}
// /////////////////////////////////// CONTAINERs /////////////////////////

const PageContainer = styled.div`
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  //60px é o tamanho do footer que aparece nesse breakpoint
  padding-bottom: calc(${SPACINGS.space6} + 60px);
  @media ${breakPoints.tablet} {
    padding-bottom: ${SPACINGS.space6};
  }
`;
const LoadingContainer = styled.div`
  flex-direction: column;
  min-width: 32px;
  height: calc(100% - 240px);
  align-items: center;
  display: flex;
  justify-content: center;
  @media ${breakPoints.tablet} {
    height: calc(100% - 180px);
  }
`;

const TotalIngressosContainer = styled.div`
  display: flex;
  height: 48px;
  background-color: ${COLORS.darkBlue};
  min-width: 290px;
  width: 100%;
  border-radius: 5px;
  align-items: center;
  overflow: overlay;
  font-family: Rubik, sans-serif;
  @media ${breakPoints.mobileL} {
    min-width: 550px;
  }
`;

const TicketsDataContainer = styled.div`
  justify-content: center;
  padding: 0 0 ${SPACINGS.space4} 0;
  width: 100%;
`;

// /////////////////////////////////// TEXTs //////////////////////////////
const QuantidadeTotalText = styled.span`
  padding-left: 45px;
  color: ${COLORS.white};
  font-size: ${FONTS_SIZE.fontSize0};
  height: 42;
`;
const ValorTotalText = styled.span`
  text-align: right;
  color: ${COLORS.white};
  font-size: ${FONTS_SIZE.fontSize0};
  height: 42;
`;
const LoadingText = styled.span`
  color: ${COLORS.gray};
  font-size: ${FONTS_SIZE.fontSize0};
  height: 42;
  width: 80%;
  @media ${breakPoints.mobileL} {
    font-size: ${FONTS_SIZE.fontSize1};
    width: auto;
  }
`;
// /////////////////////////////////// ICONs //////////////////////////////

const LoadingIcon = styled(BiLoaderAlt)`
  animation: rotate 1.5s linear infinite;
  @keyframes rotate {
    to {
      transform: rotate(360deg);
    }
  }
`;
