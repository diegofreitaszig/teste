import PropTypes from "prop-types";
import React, { useEffect, useState } from "react";

import Swal from "sweetalert2";

import LoteTable from "components/ingressos/LoteTable";
import Loading from "components/loading";
import { COLORS } from "services/constants";
import New_api from "services/NewApi";

import { useCurrencyEventContext } from "contexts/currency-event-context";
import { useTranslation } from "react-i18next";
import api from "../../services/api";
import ModalPassportLot from "./ModalPassportLot";
import ModalPassportSector from "./ModalPassportSector";
import {
  SectorContainer,
  SectorHeaderContainer,
  EditNameContainer,
  SectorNamePaddingContainer,
  SectorNameText,
  IconCircle,
  EditIcon,
  IconCircleDanger,
  TrashIcon,
  NewLoteButtonContainer,
  VendidosText,
  DisponibilidadeText,
  InfoTextBarContainer,
  NewLoteButton,
  NewLoteText,
  AddButon,
  ScrollBarContainer,
  ValorText2,
  ValorText,
  AcoesText,
  PaddingLoteContainer,
  InfoBarAndLoteContainer,
  LotesText,
} from "./SectorTableStyle";

SectorTable.propTypes = {
  sectorData: PropTypes.shape({
    id: PropTypes.string,
    esl_id: PropTypes.number,
    sector: PropTypes.string,
    min_purchase: PropTypes.number,
    max_purchase: PropTypes.number,
    cpf_max_purchase: PropTypes.number,
    cpf_limit: PropTypes.number,
    description: PropTypes.string,
    tickets: PropTypes.arrayOf(PropTypes.shape({})),
  }),
  setRefetch: PropTypes.func,
  refetch: PropTypes.bool,
  sectorNames: PropTypes.arrayOf(PropTypes.string),
  setReload: PropTypes.func,
  editModal: PropTypes.func,
  openModalSetor: PropTypes.func,
  isPassport: PropTypes.bool,
  isAutomaticTurn: PropTypes.bool,
};

export default function SectorTable(props) {
  // eslint-disable-next-line no-undef
  const windowJS = window;
  const urlParams = new URLSearchParams(windowJS.location.search);
  const eventId = urlParams.get("event_id");
  const [isOpen, setIsOpen] = React.useState(false);

  const {
    sectorData,
    setRefetch,
    refetch,
    sectorSeatsId,
    setReload,
    isPassport,
    openModalSetor,
    editModal,
    isAutomaticTurn,
    setManagerDrawerOpen,
    setEditingValues,
    sessions,
    availableSessions,
    setIsEditingTicket,
  } = props;

  const hasSessions = !!props?.eventSettings?.hasSessions;
  const { id, tickets, sector } = sectorData;

  const [isSectorOpen, setIsSectorOpen] = React.useState(false);
  const [resourceData, setResourceData] = React.useState();
  const sectorTextRef = React.useRef(null);
  const [isLoading, setIsLoading] = useState(false);
  const [seatsEventKey, setSeatsEventKey] = React.useState();
  const [seatsCategories, setSeatsCategories] = React.useState([]);
  const { currency } = useCurrencyEventContext();
  const { t } = useTranslation("components", {
    keyPrefix: "tickets.sector-table",
  });

  async function openEditSectorModal() {
    api.get("/passports/" + id).then((res) => {
      setResourceData(res.data);
      setIsSectorOpen(!isSectorOpen);
    });
  }

  function closeSectorModal(closed) {
    setResourceData(null);
    setIsSectorOpen(closed);
  }

  function deleteEventSector(eventSector) {
    Swal.fire({
      title: t("alert.remove.title", { sector: eventSector.sector }),
      icon: "warning",
      text: t("alert.remove.text"),
      showCancelButton: true,
      confirmButtonColor: COLORS.danger,
      cancelButtonColor: COLORS.blue,
      confirmButtonText: t("alert.remove.confirm"),
      cancelButtonText: t("alert.remove.cancel"),
    }).then((result) => {
      if (result.value) {
        setIsLoading(true);
        New_api.delete(`/event_sectors/${eventSector.id}`)
          .then(() => {
            Swal.fire({
              title: t("alert.remove.success.title"),
              icon: "success",
              confirmButtonText: t("alert.remove.button-text"),
            });
            setIsLoading(false);
            setReload(true);
          })
          .catch((error) => {
            Swal.fire({
              title: t("alert.remove.error.title"),
              icon: "error",
              text: t(
                error.response.data.code === "RESTRICTION_WITH_ERROR"
                  ? "alert.remove.error.restriction"
                  : "alert.remove.error.generic"
              ),
              confirmButtonText: t("alert.remove.button-text"),
            });
            setIsLoading(false);
          });
      }
    });
  }

  useEffect(() => {
    New_api.get(`/events/${eventId}`, {
      params: { fields: ["seats_integration_id"] },
    })
      .then(({ data: { seats_integration_id } }) => {
        if (seats_integration_id) {
          setSeatsEventKey(seats_integration_id);

          return New_api.get(
            `/events/${seats_integration_id}/seats/categories`
          );
        }
      })
      .then((res) => {
        if (res?.data) {
          setSeatsCategories(res.data);
        }
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <SectorContainer className="col-12 p-0 card">
      {isLoading ? <Loading title={`${t("loading")}...`} /> : null}
      <SectorHeaderContainer>
        <EditNameContainer>
          <SectorNamePaddingContainer>
            <SectorNameText ref={sectorTextRef}>{sector}</SectorNameText>
          </SectorNamePaddingContainer>
          <IconCircle
            style={{
              transition: "all 350ms ease-in-out",
              opacity: 1,
            }}
            onClick={() => {
              if (isPassport) {
                openEditSectorModal();
              } else {
                openModalSetor();
                editModal(true, sector, sectorSeatsId, sectorData.id);
              }
            }}
          >
            <EditIcon />
          </IconCircle>
          <IconCircleDanger
            style={{
              transition: "all 350ms ease-in-out",
              opacity: 1,
            }}
            onClick={() => {
              deleteEventSector(sectorData);
            }}
          >
            <TrashIcon />
          </IconCircleDanger>
        </EditNameContainer>
        <NewLoteButtonContainer>
          <NewLoteButton
            onClick={() => {
              if (props?.eventSettings?.version === 2) {
                setManagerDrawerOpen(parseInt(id));
              } else {
                setIsOpen(true);
              }
            }}
          >
            <NewLoteText>{t("add-lot-button")}</NewLoteText>
            <AddButon />
          </NewLoteButton>
        </NewLoteButtonContainer>
      </SectorHeaderContainer>
      <ScrollBarContainer className="sector overflow-x-auto">
        <InfoBarAndLoteContainer>
          {hasSessions ? (
            <InfoTextBarContainer className="col-12">
              <LotesText className="col-2 justify-content-start">
                {t("text-bar.lot")}
              </LotesText>
              <ValorText2 className="col-1 justify-content-start">
                {t("text-bar.linkedSessions")}
              </ValorText2>
              <ValorText className="col-1 justify-content-start">
                {t("text-bar.value")}
              </ValorText>
              <VendidosText className="col-3 justify-content-center">
                {t("text-bar.sold-plus-pending")}
              </VendidosText>
              <VendidosText className="col-2 justify-content-start">
                {t("text-bar.available")}
              </VendidosText>
              <DisponibilidadeText className="col-2">
                {t("text-bar.availability")}
              </DisponibilidadeText>
              <AcoesText className="col-1 justify-content-end">
                {t("text-bar.actions")}
              </AcoesText>
            </InfoTextBarContainer>
          ) : (
            <InfoTextBarContainer className="col-12">
              <LotesText className="col-3 justify-content-start">
                {t("text-bar.lot")}
              </LotesText>
              <ValorText className="col-1 justify-content-start">
                {t("text-bar.value")}
              </ValorText>
              <VendidosText className="col-3 justify-content-end">
                {t("text-bar.sold-plus-pending")}
              </VendidosText>
              <VendidosText className="col-2 justify-content-start">
                {t("text-bar.available")}
              </VendidosText>
              <DisponibilidadeText className="col-2">
                {t("text-bar.availability")}
              </DisponibilidadeText>
              <AcoesText className="col-1 justify-content-end">
                {t("text-bar.actions")}
              </AcoesText>
            </InfoTextBarContainer>
          )}
          <PaddingLoteContainer>
            {tickets.length === 0 && <p>{t("pending-lot")}</p>}

            {tickets.map((lotes) => (
              <LoteTable
                currency={currency}
                key={lotes.id}
                lotes={lotes}
                eventId={eventId}
                sectorId={id}
                setRefetch={setRefetch}
                refetch={refetch}
                isPassport={isPassport}
                loteNumber={tickets.length}
                isAutomaticTurn={isAutomaticTurn}
                eventSettings={props.eventSettings}
                setIsEditingTicket={setIsEditingTicket}
                setManagerDrawerOpen={setManagerDrawerOpen}
                setEditingValues={setEditingValues}
                sessions={sessions}
                availableSessions={availableSessions}
                loteNames={tickets
                  .map((ticket) => {
                    if (ticket.lot.name !== lotes.lot.name) {
                      return ticket.lot.name;
                    }
                    return false;
                  })
                  .filter(Boolean)}
                setReload={setReload}
              />
            ))}
          </PaddingLoteContainer>
        </InfoBarAndLoteContainer>
      </ScrollBarContainer>

      <ModalPassportLot
        setRefetch={setRefetch}
        eventId={parseInt(eventId)}
        sectorId={parseInt(id)}
        toggleFunction={{ isOpen, setIsOpen }}
        isPassport={isPassport}
        isAutomaticTurn={isAutomaticTurn}
      />

      <ModalPassportSector
        sector={resourceData}
        eventId={eventId}
        setRefetch={setRefetch}
        toggleFunction={{
          isOpen: !!resourceData,
          setIsOpen: closeSectorModal,
        }}
        seatsEventKey={seatsEventKey}
        seatsCategoriesList={seatsCategories}
      />
    </SectorContainer>
  );
}
