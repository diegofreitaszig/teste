/* eslint-disable no-nested-ternary */
import PropTypes from "prop-types";
import React, { useEffect } from "react";
import Switch from "react-switch";
import styled from "styled-components";
import { toast } from "react-toastify";

import { BiLoaderAlt, BiTrashAlt } from "react-icons/bi";
import { BsEye, BsEyeSlash, BsLink45Deg } from "react-icons/bs";

import { useDialog } from "components/dialogModal";
import { useCurrencyEventContext } from "contexts/currency-event-context";
import { useTranslation } from "react-i18next";
import { IoIosSave } from "react-icons/io";
import api from "services/api";
import { COLORS, SPACINGS } from "services/constants";
import Swal from "sweetalert2";
import { formatCurrency } from "utils";
import { loadSessionsByTicketType } from "./helpers";
import ModalPublic from "./ModalPublic";
import ModalVincular from "./ModalVincular";
import { useTicketSessionsDrawer } from "./SessionsDrawer";
import { useHistory } from "react-router-dom";

IngressosTable.propTypes = {
  type: PropTypes.shape({
    id: PropTypes.number,
    value: PropTypes.number,
    sold: PropTypes.number,
    qty: PropTypes.number,
    active: PropTypes.number,
    is_public: PropTypes.number,
    available: PropTypes.number,
    type: PropTypes.string,
  }),
  isOpen: PropTypes.bool,
  ticketState: PropTypes.shape({
    ticketData: PropTypes.shape({
      sectorLot: PropTypes.shape({
        id: PropTypes.string,
        status: PropTypes.number,
        qty: PropTypes.number,
      }),
      types: PropTypes.arrayOf(
        PropTypes.shape({
          id: PropTypes.number,
          active: PropTypes.number,
          qty: PropTypes.number,
        })
      ),
    }),
    setTicketData: PropTypes.func,
  }),
  setRefetch: PropTypes.func,
  loteQty: PropTypes.number,
  calcPercentVendidos: PropTypes.func,
};

export default function IngressosTable(props) {
  const {
    type,
    isOpen,
    ticketState,
    calcPercentVendidos,
    loteQty,
    setRefetch,
    eventId,
    setLoteData,
  } = props;
  const drawer = useTicketSessionsDrawer();
  const history = useHistory();
  const handleLoadSessions = async (ticketTypeId, name) => {
    drawer({
      loading: true,
    });
    const data = await loadSessionsByTicketType(ticketTypeId);
    drawer({
      data: data.map((sessionDate) => ({
        date: new Date(sessionDate.day),
        sessions: sessionDate.sessions.map((session) => ({
          id: session.id,
          startTime: new Date(session.startTime),
          endTime: new Date(session.endTime),
          linkedLotsAmount: session.LotQty,
          linkedTicketsAmount: session.ticketTypeQty,
        })),
      })),
      name,
      type: "ticket",
      onClick: (session) => {
        history.push(
          `/tickets/new-event-edit/dates/evento?event_id=${eventId}&position=1`,
          { sessionId: session.id }
        );
      },
    });
  };
  const hasSessions = props?.eventSettings?.hasSessions;
  const { ticketData, setTicketData } = ticketState;
  const { currency, eventVersion } = useCurrencyEventContext();
  const currentTypeIndex = ticketData.types
    .map((currentType) => currentType.id)
    .indexOf(type.id);
  const [isLoading, setisLoading] = React.useState(false);
  const [saveLoading, setSaveLoading] = React.useState(false);
  const [publicIsLoading, setPublicIsLoading] = React.useState(false);
  const [isPublic, setIsPublic] = React.useState(type.is_public);
  const [modalVincularIsOpen, setModalVincularIsOpen] = React.useState(false);
  const [lastQtyValidValue, setLastQtyValidValue] = React.useState(type?.qty);
  const [modalPublicIsOpen, setModalPublicIsOpen] = React.useState(false);

  const { t } = useTranslation();

  useEffect(() => {
    if (
      hasSessions &&
      type &&
      lastQtyValidValue &&
      type.qty &&
      type.qty !== lastQtyValidValue
    ) {
      setLastQtyValidValue(type.qty);
    }
  }, [type, hasSessions, lastQtyValidValue]);

  function checkPublicAndOpenModal() {
    if (isPublic) {
      setModalPublicIsOpen(true);
      return;
    }
    setModalVincularIsOpen(true);
  }
  function submitQty(event) {
    if (event.key === "Enter") {
      // eslint-disable-next-line no-undef
      document.getElementById("submitQty").blur();
      changeTicketQty();
    }
  }

  function updateData(event) {
    let parsedIntQty = event.target.value;
    if (event.target.value) {
      parsedIntQty = parseInt(parsedIntQty, 10);
    }
    setLastQtyValidValue(parsedIntQty);
  }
  function AlertSwalToggle() {
    if (!ticketData.sectorLot.status) {
      Swal.fire({
        icon: "info",
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#95aac9",
        text: t("components:tickets.ticketsTable.activeLot"),
        confirmButtonText: t("global:confirmButtonText"),
        customClass: {
          container: "swal-wide",
        },
      });
    }
  }

  function changeType({ changeActive, changeQty, changeStatus }) {
    let { status } = ticketData.sectorLot;

    if (changeStatus !== undefined) {
      status = changeStatus;
    }

    return {
      sectorLot: {
        id: ticketData.sectorLot.id,
        status,
        qty: loteQty,
      },
      types: ticketData.types.map((compareType) => {
        if (compareType.id === type.id) {
          let { active, qty } = compareType;
          if (changeActive !== undefined) {
            active = changeActive;
          }
          if (changeQty !== undefined) {
            qty = changeQty;
          }

          return {
            id: compareType.id,
            active,
            qty,
          };
        }
        return compareType;
      }),
    };
  }

  function togglePublic() {
    setPublicIsLoading(true);

    const changePublic = {
      id: type.id,
      isPublic: !isPublic,
    };

    api
      .post("event/ticket/type/public", changePublic)
      .then(() => {
        setIsPublic(!isPublic);
        toast.success(
          t("components:tickets.ticketsTable.ticketChangedSuccessfully")
        );
      })
      .catch(() => {
        toast.error(t(""));
      })
      .finally(() => {
        setPublicIsLoading(false);
      });
  }

  async function sendChanges() {
    setisLoading(true);
    let newActiveNumber = 0;
    if (type?.active === 0) {
      newActiveNumber = 1;
    }
    const typeDataToSend = changeType({ changeActive: newActiveNumber });
    await updateType(typeDataToSend);
    setRefetch(true);
  }

  function changeTicketQty() {
    if (eventVersion === 2) {
      return;
    }

    if (lastQtyValidValue > loteQty) {
      toast.error(
        t("components:tickets.ticketsTable.ticketQtyExceedsAvailable")
      );
      setLastQtyValidValue(ticketData.types[currentTypeIndex].qty);
      return;
    }
    if (lastQtyValidValue < type.sold) {
      toast.error(t("components:tickets.ticketsTable.ticketQtyLessThanSold"));
      setLastQtyValidValue(type.sold);
      return;
    }
    if (!lastQtyValidValue || lastQtyValidValue < 0) {
      toast.error(t("components:tickets.ticketsTable.invalidTicketQty"));
      setLastQtyValidValue(type.sold);
      return;
    }
    setSaveLoading(true);
    const updateTicket = changeType({ changeQty: lastQtyValidValue });
    updateType(updateTicket);
  }

  function updateType(updatedTypeData) {
    return api
      .post("update/sectorlot", updatedTypeData)
      .then(() => {
        setTicketData(updatedTypeData);
        toast.success(t("components:tickets.ticketsTable.changedSuccessfully"));
        setLoteData((prev) => ({
          ...prev,
          types: prev.types.map((ticketType) => {
            if (ticketType.id === type.id) {
              return {
                ...ticketType,
                active: !!ticketType.active,
              };
            } else {
              return ticketType;
            }
          }),
        }));
      })
      .catch(() => {
        toast.error(t("global:errors.internalServerError"));
        setLastQtyValidValue(ticketData.types[currentTypeIndex].qty);
      })
      .finally(() => {
        setSaveLoading(false);
        setisLoading(false);
      });
  }

  function deleteTicketType(ticketTypeId) {
    try {
      api
        .delete(`event/ticket-type/${ticketTypeId}`)
        .then(() => {
          Swal.fire({
            title: t("components:tickets.ticketsTable.deletedSuccessfully"),
            icon: "success",
            confirmButtonText: t("components:tickets.ticketsTable.closeAlert"),
          });
        })
        .catch(() => {
          Swal.fire({
            title: t("components:tickets.ticketsTable.deletion.error"),
            icon: "error",
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#95aac9",
            confirmButtonText: t("components:tickets.ticketsTable.closeAlert"),
          });
        })
        .finally(() => {
          setRefetch(true);
        });
    } catch (error) {
      toast.error(t("components:tickets.ticketsTable.deletion.error"));
      setRefetch(true);
    }
  }

  const dialog = useDialog();

  const onDeleteTicketClick = () => {
    const isSessionEvent = eventVersion === 2 && hasSessions;
    dialog({
      zIndex: 102,
      status: "error",
      showCancelButton: true,
      title: isSessionEvent
        ? t("components:tickets.ticketsTable.deletion.sessionAlertTitle")
        : t("components:tickets.ticketsTable.deletion.alertTitle"),
      description: isSessionEvent ? (
        <Description>
          {t(
            "components:tickets.ticketsTable.deletion.sessionAlertDescription"
          )}
        </Description>
      ) : (
        <Description>
          {t("components:tickets.ticketsTable.deletion.alertDescription")}{" "}
          <strong>{type.type}</strong>?
        </Description>
      ),
      confirmButtonText: t(
        "components:tickets.ticketsTable.deletion.confirmButton"
      ),
      cancelButtonStyle: {
        border: "none",
        color: " #171719",
        fontFamily: "Lato",
        fontSize: "16px",
        fontWeight: 700,
        lineHeight: "150%",
      },
      confirmButtonStyle: {
        borderRadius: "8px",
        background: " #1C70E9",
        color: "#FFF",
        fontFamily: "Lato",
        fontSize: "16px",
        fontWeight: 700,
        lineHeight: "150%",
      },
      onConfirm: () => {
        deleteTicketType(ticketData.types[currentTypeIndex]?.id);
      },
    });
  };

  return (
    type.type &&
    (hasSessions ? (
      <LoteContainer
        className="col-12 p-0"
        style={
          isOpen
            ? {
                height: "42px",
                visibility: "visible",
                transition: "all 350ms ease-in-out",
                opacity: 1,
              }
            : {
                height: "0px",
                opacity: 0,
                visibility: "hidden",
                transition: "all 350ms ease-in-out",
              }
        }
      >
        <NameLoteText
          style={
            type?.active
              ? {
                  transition: "all 350ms ease-in-out",
                  opacity: 1,
                }
              : {
                  opacity: 0.4,
                  transition: "all 350ms ease-in-out",
                }
          }
          className="col-2 justify-content-start"
        >
          {type.type}
        </NameLoteText>
        <ValueLoteText
          onClick={() => handleLoadSessions(type.id, type.type)}
          style={
            type?.active
              ? {
                  transition: "all 350ms ease-in-out",
                  opacity: 1,
                  textDecoration: "underline",
                  cursor: "pointer",
                }
              : {
                  opacity: 0.4,
                  transition: "all 350ms ease-in-out",
                  textDecoration: "underline",
                  cursor: "pointer",
                }
          }
          className="col-1 p-0 justify-content-center"
        >
          {type?.sessionTickets?.length}
        </ValueLoteText>
        <ValueLoteText
          style={
            type?.active
              ? {
                  transition: "all 350ms ease-in-out",
                  opacity: 1,
                }
              : {
                  opacity: 0.4,
                  transition: "all 350ms ease-in-out",
                }
          }
          className="col-1 p-0"
        >
          {formatCurrency(type.value, { isCents: true, currency })}
        </ValueLoteText>
        <RowContainer className="col-3 justify-content-center">
          <div
            style={{
              width: "130px",
              display: "flex",
              flexDirection: "row",
            }}
          >
            <InputVendido
              style={
                type?.active
                  ? {
                      transition: "all 350ms ease-in-out",
                      opacity: 1,
                    }
                  : {
                      opacity: 0.4,
                      transition: "all 350ms ease-in-out",
                    }
              }
              disabled
              name="sold"
              value={type.sold}
            />
            <InputPendente
              style={
                type?.active
                  ? {
                      transition: "all 350ms ease-in-out",
                      opacity: 1,
                    }
                  : {
                      opacity: 0.4,
                      transition: "all 350ms ease-in-out",
                    }
              }
              disabled
              name="pending"
              value={Math.max(0, type.qty - (type.sold + type.available))}
            />
          </div>
        </RowContainer>
        <RowContainer className="col-2 pl-2">
          <InputDisponivel
            style={
              type?.active
                ? {
                    transition: "all 350ms ease-in-out",
                    opacity: 1,
                  }
                : {
                    opacity: 0.4,
                    transition: "all 350ms ease-in-out",
                  }
            }
            name="available"
            disabled={eventVersion === 2}
            type="number"
            id="submitQty"
            onChange={updateData}
            value={lastQtyValidValue}
            onKeyDown={submitQty}
          />

          {eventVersion === 1 && (
            <SaveButtonContainer>
              <SaveButton
                disabled={lastQtyValidValue === type?.qty}
                onClick={changeTicketQty}
              >
                {saveLoading ? (
                  <LoadingIcon color={COLORS.darkBlue} size={20} />
                ) : (
                  <SaveIcon
                    style={
                      lastQtyValidValue !== type?.qty
                        ? {
                            opacity: 1,
                            transition: "all 350ms ease-in-out",
                          }
                        : {
                            opacity: 0,
                            transition: "all 350ms ease-in-out",
                          }
                    }
                  />
                )}
              </SaveButton>
            </SaveButtonContainer>
          )}

          <ProgressBarContainer>
            <ProgressBarContentContainer
              hasSessions
              style={
                type?.active
                  ? {
                      transition: "all 350ms ease-in-out",
                      opacity: 1,
                    }
                  : {
                      opacity: 0.4,
                      transition: "all 350ms ease-in-out",
                    }
              }
            >
              <ProgressPendenteBarProgressContainer
                style={{
                  width: calcPercentVendidos(
                    type.sold + type.qty - (type.sold + type.available),
                    type.qty
                  ),
                }}
              />
              <ProgressBarProgressContainer
                style={{
                  width: calcPercentVendidos(type.sold, type.qty),
                  marginLeft: -calcPercentVendidos(
                    type.sold + type.qty - (type.sold + type.available),
                    type.qty
                  ),
                }}
              />
            </ProgressBarContentContainer>
          </ProgressBarContainer>
        </RowContainer>
        <RowContainer className="col-2 justify-content-center align-itens-center p-0">
          <DisponibilidadeSpacingContainer />
          {isLoading ? (
            <LoadingContainer>
              <LoadingIcon color={COLORS.darkBlue} size={20} />
            </LoadingContainer>
          ) : (
            <LoadingContainer>
              <AlertSwalButton
                style={
                  type?.active
                    ? {
                        transition: "all 350ms ease-in-out",
                        opacity: 1,
                      }
                    : {
                        opacity: 0.4,
                        transition: "all 350ms ease-in-out",
                      }
                }
                onClick={() => AlertSwalToggle()}
              >
                <Switch
                  handleDiameter={16}
                  onColor="#75d1f2"
                  onHandleColor={COLORS.middleBlue}
                  offColor={COLORS.weakGray}
                  offHandleColor={COLORS.gray}
                  height={12}
                  width={28}
                  disabled={!ticketData.sectorLot.status}
                  onChange={() => sendChanges()}
                  checked={!!type?.active}
                  uncheckedIcon={false}
                  checkedIcon={false}
                />
              </AlertSwalButton>
            </LoadingContainer>
          )}

          <RowContainer
            style={{ height: "42px", alignItems: "center", width: "100%" }}
          >
            <DisbonibilidadeText
              style={
                type?.active
                  ? {
                      color: COLORS.middleBlue,
                      transition: "all 350ms ease-in-out",
                      opacity: 1,
                    }
                  : {
                      color: COLORS.gray,
                      transition: "all 350ms ease-in-out",
                      opacity: 0.4,
                    }
              }
            >
              {type?.active
                ? t("components:tickets.ticketsTable.available")
                : t("components:tickets.ticketsTable.unavailable")}
            </DisbonibilidadeText>
          </RowContainer>
        </RowContainer>
        <ActionButtonsContainer className="col-1 p-0 justify-content-end">
          <ActionButtons onClick={onDeleteTicketClick}>
            <BiTrashAlt
              style={
                type?.active
                  ? {
                      transition: "all 350ms ease-in-out",
                      opacity: 1,
                    }
                  : {
                      opacity: 0.4,
                      transition: "all 350ms ease-in-out",
                    }
              }
              color={COLORS.darkGray}
              size={14}
            />
          </ActionButtons>
          <ActionButtons onClick={() => checkPublicAndOpenModal()}>
            <BsLink45Deg
              style={
                type?.active
                  ? {
                      transition: "all 350ms ease-in-out",
                      opacity: 1,
                    }
                  : {
                      opacity: 0.4,
                      transition: "all 350ms ease-in-out",
                    }
              }
              color={isPublic ? COLORS.gray : COLORS.darkGray}
              size={14}
            />
          </ActionButtons>
          <ActionButtons onClick={() => togglePublic()}>
            {publicIsLoading ? (
              <LoadingIcon color={COLORS.darkBlue} size={14} />
            ) : isPublic ? (
              <BsEye
                style={
                  type?.active
                    ? {
                        transition: "all 350ms ease-in-out",
                        opacity: 1,
                      }
                    : {
                        opacity: 0.4,
                        transition: "all 350ms ease-in-out",
                      }
                }
                color={COLORS.darkGray}
                size={14}
              />
            ) : (
              <BsEyeSlash
                style={
                  type?.active
                    ? {
                        transition: "all 350ms ease-in-out",
                        opacity: 1,
                      }
                    : {
                        opacity: 0.4,
                        transition: "all 350ms ease-in-out",
                      }
                }
                color={COLORS.gray}
                size={14}
              />
            )}
          </ActionButtons>
        </ActionButtonsContainer>

        <ModalVincular
          toggleFunction={{ modalVincularIsOpen, setModalVincularIsOpen }}
          typeId={ticketData.types[currentTypeIndex]?.id}
        />

        <ModalPublic
          toggleFunction={{ modalPublicIsOpen, setModalPublicIsOpen }}
          togglePublic={togglePublic}
        />
      </LoteContainer>
    ) : (
      <LoteContainer
        className="col-12 p-0"
        style={
          isOpen
            ? {
                height: "42px",
                visibility: "visible",
                transition: "all 350ms ease-in-out",
                opacity: 1,
              }
            : {
                height: "0px",
                opacity: 0,
                visibility: "hidden",
                transition: "all 350ms ease-in-out",
              }
        }
      >
        <NameLoteText
          style={
            type?.active
              ? {
                  transition: "all 350ms ease-in-out",
                  opacity: 1,
                }
              : {
                  opacity: 0.4,
                  transition: "all 350ms ease-in-out",
                }
          }
          className="col-3 justify-content-start"
        >
          {type.type}
        </NameLoteText>
        <ValueLoteText
          style={
            type?.active
              ? {
                  transition: "all 350ms ease-in-out",
                  opacity: 1,
                }
              : {
                  opacity: 0.4,
                  transition: "all 350ms ease-in-out",
                }
          }
          className="col-2 p-0"
        >
          {formatCurrency(type.value, {
            isCents: props.eventSettings?.version === 2,
            currency,
          })}
        </ValueLoteText>
        <RowContainer className="col-2 justify-content-end">
          <div
            style={{
              width: "130px",
              display: "flex",
              flexDirection: "row",
            }}
          >
            <InputVendido
              style={
                type?.active
                  ? {
                      transition: "all 350ms ease-in-out",
                      opacity: 1,
                    }
                  : {
                      opacity: 0.4,
                      transition: "all 350ms ease-in-out",
                    }
              }
              disabled
              name="sold"
              value={type.sold}
            />
            <InputPendente
              style={
                type?.active
                  ? {
                      transition: "all 350ms ease-in-out",
                      opacity: 1,
                    }
                  : {
                      opacity: 0.4,
                      transition: "all 350ms ease-in-out",
                    }
              }
              disabled
              name="pending"
              value={Math.max(0, type.qty - (type.sold + type.available))}
            />
          </div>
        </RowContainer>
        <RowContainer className="col-2 pl-2 justify-content-between">
          <InputDisponivel
            style={
              !!type?.active
                ? {
                    transition: "all 350ms ease-in-out",
                    opacity: 1,
                  }
                : {
                    opacity: 0.4,
                    transition: "all 350ms ease-in-out",
                  }
            }
            name="available"
            type="number"
            id="submitQty"
            onChange={updateData}
            value={lastQtyValidValue}
            onKeyDown={submitQty}
          />

          <SaveButtonContainer>
            <SaveButton
              disabled={lastQtyValidValue === type?.qty}
              onClick={changeTicketQty}
            >
              {saveLoading ? (
                <LoadingIcon color={COLORS.darkBlue} size={20} />
              ) : (
                <SaveIcon
                  style={
                    lastQtyValidValue !== type?.qty
                      ? {
                          opacity: 1,
                          transition: "all 350ms ease-in-out",
                        }
                      : {
                          opacity: 0,
                          transition: "all 350ms ease-in-out",
                        }
                  }
                />
              )}
            </SaveButton>
          </SaveButtonContainer>

          <ProgressBarContainer>
            <ProgressBarContentContainer
              hasSessions={false}
              style={
                type?.active
                  ? {
                      transition: "all 350ms ease-in-out",
                      opacity: 1,
                    }
                  : {
                      opacity: 0.4,
                      transition: "all 350ms ease-in-out",
                    }
              }
            >
              <ProgressPendenteBarProgressContainer
                style={{
                  width: calcPercentVendidos(
                    type.sold + type.qty - (type.sold + type.available),
                    type.qty
                  ),
                }}
              />
              <ProgressBarProgressContainer
                style={{
                  width: calcPercentVendidos(type.sold, type.qty),
                  marginLeft: -calcPercentVendidos(
                    type.sold + type.qty - (type.sold + type.available),
                    type.qty
                  ),
                }}
              />
            </ProgressBarContentContainer>
          </ProgressBarContainer>
        </RowContainer>
        <RowContainer className="col-2 justify-content-center align-itens-center p-0">
          <DisponibilidadeSpacingContainer />
          {isLoading ? (
            <LoadingContainer>
              <LoadingIcon color={COLORS.darkBlue} size={20} />
            </LoadingContainer>
          ) : (
            <LoadingContainer>
              <AlertSwalButton
                style={
                  type?.active
                    ? {
                        transition: "all 350ms ease-in-out",
                        opacity: 1,
                      }
                    : {
                        opacity: 0.4,
                        transition: "all 350ms ease-in-out",
                      }
                }
                onClick={() => AlertSwalToggle()}
              >
                <Switch
                  handleDiameter={16}
                  onColor="#75d1f2"
                  onHandleColor={COLORS.middleBlue}
                  offColor={COLORS.weakGray}
                  offHandleColor={COLORS.gray}
                  height={12}
                  width={28}
                  disabled={!ticketData.sectorLot.status}
                  onChange={() => sendChanges()}
                  checked={!!type?.active}
                  uncheckedIcon={false}
                  checkedIcon={false}
                />
              </AlertSwalButton>
            </LoadingContainer>
          )}

          <RowContainer
            style={{ height: "42px", alignItems: "center", width: "100%" }}
          >
            <DisbonibilidadeText
              style={
                type?.active
                  ? {
                      color: COLORS.middleBlue,
                      transition: "all 350ms ease-in-out",
                      opacity: 1,
                    }
                  : {
                      color: COLORS.gray,
                      transition: "all 350ms ease-in-out",
                      opacity: 0.4,
                    }
              }
            >
              {type?.active
                ? t("components:tickets.ticketsTable.available")
                : t("components:tickets.ticketsTable.unavailable")}
            </DisbonibilidadeText>
          </RowContainer>
        </RowContainer>
        <ActionButtonsContainer className="col-1 p-0 justify-content-end">
          <ActionButtons onClick={onDeleteTicketClick}>
            <BiTrashAlt
              style={
                type?.active
                  ? {
                      transition: "all 350ms ease-in-out",
                      opacity: 1,
                    }
                  : {
                      opacity: 0.4,
                      transition: "all 350ms ease-in-out",
                    }
              }
              color={COLORS.darkGray}
              size={14}
            />
          </ActionButtons>
          <ActionButtons onClick={() => checkPublicAndOpenModal()}>
            <BsLink45Deg
              style={
                type?.active
                  ? {
                      transition: "all 350ms ease-in-out",
                      opacity: 1,
                    }
                  : {
                      opacity: 0.4,
                      transition: "all 350ms ease-in-out",
                    }
              }
              color={isPublic ? COLORS.gray : COLORS.darkGray}
              size={14}
            />
          </ActionButtons>
          <ActionButtons onClick={() => togglePublic()}>
            {publicIsLoading ? (
              <LoadingIcon color={COLORS.darkBlue} size={14} />
            ) : isPublic ? (
              <BsEye
                style={
                  type?.active
                    ? {
                        transition: "all 350ms ease-in-out",
                        opacity: 1,
                      }
                    : {
                        opacity: 0.4,
                        transition: "all 350ms ease-in-out",
                      }
                }
                color={COLORS.darkGray}
                size={14}
              />
            ) : (
              <BsEyeSlash
                style={
                  type?.active
                    ? {
                        transition: "all 350ms ease-in-out",
                        opacity: 1,
                      }
                    : {
                        opacity: 0.4,
                        transition: "all 350ms ease-in-out",
                      }
                }
                color={COLORS.gray}
                size={14}
              />
            )}
          </ActionButtons>
        </ActionButtonsContainer>

        <ModalVincular
          toggleFunction={{ modalVincularIsOpen, setModalVincularIsOpen }}
          typeId={ticketData.types[currentTypeIndex]?.id}
        />

        <ModalPublic
          toggleFunction={{ modalPublicIsOpen, setModalPublicIsOpen }}
          togglePublic={togglePublic}
        />
      </LoteContainer>
    ))
  );
}
// /////////////////////////////////// CONTAINERs /////////////////////////
const SaveButtonContainer = styled.div`
  display: flex;
  justify-content: flex-start;
  min-width: 40px;
  width: fit-content;
  padding-left: ${SPACINGS.space1};
`;
const RowContainer = styled.div`
  display: flex;
  flex-direction: row;
  width: 100%;
  align-items: center;
`;

const ProgressBarContainer = styled.div`
  display: none;
  @media (min-width: 1150px) {
    display: flex;
    justify-content: flex-start;
    align-items: center;
  }
`;
const DisponibilidadeSpacingContainer = styled.div`
  display: none;
  @media (min-width: 1150px) {
    height: 42px;
    align-items: center;
    width: 100%;
    display: flex;
  }
`;
const LoteContainer = styled.div`
  height: 42px;
  display: flex;
  background-color: ${COLORS.lightGray};
  border: none;
  align-items: center;
  border-radius: 5px;
  justify-content: space-between;
`;

const LoadingContainer = styled.div`
  min-width: 32px;
  display: flex;
  justify-content: center;
`;

const ActionButtonsContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: row;
`;
const ProgressBarContentContainer = styled.div`
  display: flex;
  justify-content: flex-start;
  height: 6px;
  border-radius: 3px;
  width: 120px;
  background-color: ${COLORS.weakGray};
  margin-left: ${({ hasSessions }) => (hasSessions ? "40px" : "0")};
`;

const ProgressBarProgressContainer = styled.div`
  height: 6px;
  border-radius: 3px;
  width: 30px;
  background-color: ${COLORS.middleBlue};
`;

const ProgressPendenteBarProgressContainer = styled.div`
  height: 6px;
  border-radius: 3px;
  width: 30px;
  background-color: #44d1f4;
`;
// /////////////////////////////////// TEXTs /////////////////////////

const DisbonibilidadeText = styled.p`
  margin: 0;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  text-align: center;
  font-size: 12px;
  padding: 2px 0 0 ${SPACINGS.space1};
`;

const ValueLoteText = styled.p`
  margin: 0;
  display: flex;
  align-items: center;
  justify-content: left;
  text-align: center;
  height: 32px;
  font-size: 12px;
  color: ${COLORS.darkGray};
`;

const NameLoteText = styled.span`
  padding-left: calc(${SPACINGS.space1} + ${SPACINGS.space5});
  margin: 0;
  display: flex;
  align-items: center;
  justify-content: left;
  text-align: center;
  height: 32px;
  font-size: 12px;
  color: ${COLORS.darkGray};
`;
// /////////////////////////////////// INPUTs /////////////////////////

const InputVendido = styled.input`
  outline: none;
  border: none;
  width: 65px;
  text-align: center;
  font-size: 12px;
  border-radius: 5px 0 0 5px;
  filter: brightness(96%);
  background-color: ${COLORS.lightGray};
  color: ${COLORS.darkGray};
  height: 25px;
`;

const InputPendente = styled.input`
  outline: none;
  border: none;
  width: 65px;
  text-align: center;
  font-size: 12px;
  border-radius: 0 5px 5px 0;
  filter: brightness(96%);
  background-color: ${COLORS.lightGray};
  color: ${COLORS.gray};
  height: 25px;
`;

const InputDisponivel = styled.input`
  outline: none;
  border: none;
  width: 65px;
  text-align: center;
  font-size: 12px;
  border-radius: 5px;
  filter: brightness(96%);
  height: 25px;
  background-color: ${COLORS.lightGray};
  color: ${COLORS.darkGray};
  &:focus {
    border: 1px ${COLORS.darkBlue} solid;
  }
`;

// /////////////////////////////////// BUTTONs /////////////////////////

const ActionButtons = styled.button`
  border: none;
  background-color: transparent;
  padding: 0 ${SPACINGS.space2} 0 0;
`;
const SaveButton = styled.button`
  border: none;
  background-color: transparent;
`;
const AlertSwalButton = styled.button`
  border: none;
  background-color: transparent;
  display: flex;
  justify-content: center;
`;

// /////////////////////////////////// ICONs ////////////////////////////

const LoadingIcon = styled(BiLoaderAlt)`
  animation: rotate 1.5s linear infinite;
  @keyframes rotate {
    to {
      transform: rotate(360deg);
    }
  }
`;

const SaveIcon = styled(IoIosSave)`
  color: ${COLORS.darkBlue};
  font-size: 18px;
`;

export const Description = styled.p`
  color: var(--text-paragraph-default, #2f2e33);

  /* base/paragraph/md */
  font-family: Lato;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: 150%; /* 24px */
`;
