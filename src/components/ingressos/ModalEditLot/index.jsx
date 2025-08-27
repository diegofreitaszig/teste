// @ts-check
import { DatePicker } from "components/datepicker";
import { useCurrencyEventContext } from "contexts/currency-event-context";
import moment from "moment-timezone";
import PropTypes from "prop-types";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import Modal from "react-modal";
import Switch from "react-switch";
import { COLORS, SPACINGS } from "services/constants";
import Swal from "sweetalert2";
import api from "services/api";

import * as Component from './style'

Modal.setAppElement("#root");
ModalEditLot.propTypes = {
  toggleFunction: PropTypes.shape({
    isOpen: PropTypes.bool,
    setIsOpen: PropTypes.func,
  }),
  isPassport: PropTypes.bool,
  ticketState: PropTypes.shape({
    ticketDataToModal: PropTypes.shape({
      id: PropTypes.number,
      name: PropTypes.string,
      expiration: PropTypes.string,
      min_purchase: PropTypes.oneOfType([PropTypes.object, PropTypes.number]),
      max_purchase: PropTypes.oneOfType([PropTypes.object, PropTypes.number]),
      cpf_max_purchase: PropTypes.oneOfType([
        PropTypes.object,
        PropTypes.number,
      ]),
      cpf_limit: PropTypes.oneOfType([PropTypes.object, PropTypes.number]),
      description: PropTypes.string,
      value: PropTypes.number,
      qty: PropTypes.number,
      price: PropTypes.number,
    }),
    setTicketDataToModal: PropTypes.func,
  }),
  loteDataState: PropTypes.shape({
    loteData: PropTypes.shape({
      id: PropTypes.string,
      lot: PropTypes.shape({
        name: PropTypes.string,
        expiration: PropTypes.string,
      }),
      status: PropTypes.number,
      qty: PropTypes.number,
      total_available: PropTypes.number,
      total_sold: PropTypes.number,
      value: PropTypes.number,
      types: PropTypes.arrayOf(
        PropTypes.shape({
          id: PropTypes.number,
          value: PropTypes.number,
          sold: PropTypes.number,
          qty: PropTypes.number,
          active: PropTypes.number,
          is_public: PropTypes.number,
          available: PropTypes.number,
          type: PropTypes.string,
        })
      ),
    }),
    setLoteData: PropTypes.func,
  }),
  loteNames: PropTypes.arrayOf(PropTypes.string),
  setRefetch: PropTypes.func,
  isAutomaticTurn: PropTypes.bool,
};

export default function ModalEditLot(props) {
  const [blockSubmit, setBlockSubmit] = useState(false);
  // eslint-disable-next-line no-undef
  const windowJS = window;
  const urlParams = new URLSearchParams(windowJS.location.search);
  const eventId = urlParams.get("event_id");
  // const pontosDeVendaMock = mockPontos;
  const [error, setError] = useState(false);
  const [saleChannels, setSaleChannels] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { t } = useTranslation("components", {
    keyPrefix: "tickets.modal-lot",
  });
  const { currencySymbol } = useCurrencyEventContext();

  const {
    toggleFunction: { isOpen, setIsOpen },
    loteDataState,
    ticketState,
    loteNames,
    isPassport,
    setRefetch,
  } = props;
  let { ticketDataToModal } = ticketState;
  const { setLoteData, loteData } = loteDataState;

  const { setTicketDataToModal } = ticketState;

  ticketDataToModal = JSON.parse(
    // @ts-ignore
    JSON.stringify(ticketDataToModal, 2, null).replace(/null/g, '""')
  );

  function chooseNumberLimit(value, min, max) {
    if (typeof value !== "number" || (value >= min && value <= max)) {
      return value;
    }

    if (value < min) {
      return min;
    }

    return max;
  }

  function setIntOrNull(value) {
    if (value) {
      return parseInt(value, 10);
    }
    return "";
  }

  function updateData(event, value) {
    const finalValue = value !== undefined ? value : event.target.value;

    if (event.target.name === "price") {
      setTicketDataToModal({
        ...ticketDataToModal,
        //@ts-ignore
        [event.target.name]: Number(`${Math.round(`${finalValue}e2`)}e-2`),
      });

      return;
    }
    setTicketDataToModal({
      ...ticketDataToModal,
      [event.target.name]: finalValue,
    });
  }

  // eslint-disable-next-line no-undef
  document.onkeydown = async function submit(evt) {
    if (evt.key === "Enter") {
      if (blockSubmit) {
        return;
      }
      if (isOpen) {
        setBlockSubmit(true);
        salvar();
        // eslint-disable-next-line no-magic-numbers
        await new Promise((resolve) => setTimeout(resolve, 2000));
        setBlockSubmit(false);
      }
    }
  };

  function updateCPFLimit() {
    setTicketDataToModal({
      ...ticketDataToModal,
      cpf_limit: ticketDataToModal.cpf_limit === 1 ? 0 : 1,
    });
  }

  const updateDate = (value) => {
    const timezoneDate = moment.tz(value, "America/Sao_Paulo");
    const formattedDate = timezoneDate.format();
    setTicketDataToModal({
      ...ticketDataToModal,
      expiration: formattedDate,
    });
  };

  function loadSaleChannels() {
    api
      .get("/ticket_sale_channels", {
        params: { page: 1, per_page: Number.MAX_SAFE_INTEGER },
      })
      .then((res) => setSaleChannels(res.data.data))
      .catch(() => {
        Swal.fire(t("alert.error.load-channels"), "", "warning");
      });
  }

  React.useEffect(() => {
    if (!isOpen) {
      setError(false);
      setTicketDataToModal({
        id: 0,
        name: "",
        expiration: "",
        min_purchase: 0,
        max_purchase: 0,
        cpf_max_purchase: 0,
        cpf_limit: 0,
        description: "",
        value: 0,
        qty: 0,
        price: 0,
        ticket_sale_channel_ids: [],
      });
    } else {
      loadSaleChannels();
    }
    // eslint-disable-next-line
  }, [isOpen]);

  function editLote(newLotInfo) {
    return api
      .post("/lot/alter/name", newLotInfo)
      .then(() => {
        setLoteData({
          id: loteData.id,
          lot: {
            name: newLotInfo.name,
            expiration: newLotInfo.expiration,
          },
          status: loteData.status,
          qty: loteData.qty,
          total_available: loteData.total_available,
          total_sold: loteData.total_sold,
          value: loteData.value,
          types: loteData.types,
        });
        setRefetch(true);

        return true;
      })
      .catch(() => {
        return false;
      });
  }

  function editIngresso(newIngressoInfo) {
    return api
      .post("/event/sector/lot", newIngressoInfo)
      .then(() => {
        setRefetch();
        return true;
      })
      .catch(() => {
        return false;
      });
  }

  async function salvar() {
    setError(false);
    if (loteNames.includes(ticketDataToModal.name)) {
      //@ts-ignore
      setError(t("error.name-unique"));
      return;
    }
    if (ticketDataToModal.name === "") {
      //@ts-ignore
      setError(t("error.name-required"));
      return;
    }

    if (isPassport) {
      await savePassLot();
    } else {
      await saveCommonLot();
    }
  }

  async function savePassLot() {
    setIsSubmitting(true);

    const passportInfo = {
      qty: ticketDataToModal.qty,
      name: ticketDataToModal.name,
      price: ticketDataToModal.price,
      cpf_limit: ticketDataToModal.cpf_limit,
      expiration: ticketDataToModal.expiration,
      description: ticketDataToModal.description,
      min_purchase: ticketDataToModal.min_purchase,
      max_purchase: ticketDataToModal.max_purchase,
      cpf_max_purchase: ticketDataToModal.cpf_max_purchase,
      ticket_sale_channel_ids: ticketDataToModal.ticket_sale_channel_ids.map(
        (item) => item.value
      ),
    };

    try {
      await api.patch(
        "/passport-sector-lots/" + ticketDataToModal.id,
        passportInfo
      );

      setRefetch(true);

      Swal.fire({
        title: t("alert.patch"),
        icon: "success",
        confirmButtonColor: "#23b936",
        cancelButtonColor: "#188125",
        text: t("alert.text"),
        confirmButtonText: t("alert.button-text"),
      });

      setTimeout(() => {
        setIsOpen(false);
        setIsSubmitting(false);
        // eslint-disable-next-line no-magic-numbers
      }, 1000);
    } catch (error) {
      setIsSubmitting(false);
      //@ts-ignore
      setError(t("error.patch"));
    }
  }

  async function saveCommonLot() {
    setIsSubmitting(true);

    const newLotInfo = {
      event_id: eventId,
      esl_id: ticketDataToModal.id,
      name: ticketDataToModal.name,
    };
    const newIngressoInfo = {
      cpf_max_purchase: ticketDataToModal.cpf_max_purchase,
      cpf_limit: ticketDataToModal.cpf_limit,
      description: ticketDataToModal.description,
      id: ticketDataToModal.id,
      max_purchase: ticketDataToModal.max_purchase,
      min_purchase: ticketDataToModal.min_purchase,
      price: ticketDataToModal.price,
      qty: ticketDataToModal.qty,
      value: ticketDataToModal.value,
      expiration: ticketDataToModal.expiration,
      ticket_sale_channel_ids: ticketDataToModal.ticket_sale_channel_ids.map(
        (item) => item.value
      ),
    };
    const requestStatus = { editLote: false, editIngresso: false };
    requestStatus.editLote = await editLote(newLotInfo);
    requestStatus.editIngresso = await editIngresso(newIngressoInfo);

    if (!requestStatus.editIngresso || !requestStatus.editLote) {
      setIsSubmitting(false);

      if (!requestStatus.editIngresso && !requestStatus.editLote) {
        //@ts-ignore
        setError(t("error.lot-and-ticket"));
        return;
      }
      if (!requestStatus.editLote) {
        //@ts-ignore
        setError(t("error.lot"));
        return;
      }
      //@ts-ignore
      setError(t("error.ticket"));
      return;
    }
    Swal.fire({
      title: t("alert.update"),
      icon: "success",
      confirmButtonColor: "#23b936",
      cancelButtonColor: "#188125",
      text: t("alert.text"),
      confirmButtonText: t("alert.button-text"),
    });
    setTimeout(() => {
      setIsOpen(false);
      setIsSubmitting(false);
      // eslint-disable-next-line no-magic-numbers
    }, 1000);
  }

  return (
    <Component.ModalComponent
      isOpen={isOpen}
      onRequestClose={() => setIsOpen(false)}
      className="shadow side-modal"
      closeTimeoutMS={500}
    >
      <Component.ModalContainer>
        <Component.HeaderContainer>
          <Component.ArrowTextContainer>
            <Component.BackArrowIcon size={23} onClick={() => setIsOpen(false)} />
            <Component.HeaderText>{t("header.edit")}</Component.HeaderText>
          </Component.ArrowTextContainer>
          <Component.CloseButton onClick={() => setIsOpen(false)}>
            <Component.CloseIcon size={25} />
          </Component.CloseButton>
        </Component.HeaderContainer>
        <Component.InputContainer>
          <Component.InfoLoteContainer>
            <div style={{ gridArea: "nomeInput" }}>
              <Component.DescriptionInputText>{t("label.name")}</Component.DescriptionInputText>
              <Component.CustomInput
                type="text"
                name="name"
                value={ticketDataToModal.name}
                onChange={updateData}
                className="form-control"
              />
            </div>
            <div style={{ gridArea: "dateInput" }}>
              <Component.DescriptionInputText>{t("label.expire")}</Component.DescriptionInputText>
              <div>
                <DatePicker
                  //@ts-ignore
                  marginLeft={[0, "-5rem"]}
                  leftIcon
                  required
                  showTime
                  //@ts-ignore
                  value={
                    ticketDataToModal.expiration
                      ? new Date(ticketDataToModal.expiration)
                      : ""
                  }
                  showTimeSelect
                  name="expiration"
                  onChange={updateDate}
                  onKeyDown={(e) => e.preventDefault()}
                  placeholderText={t("placeholder.expiration")}
                />
              </div>
            </div>
            <div style={{ gridArea: "qtyInput" }}>
              <Component.RowContainer>
                <Component.DescriptionInputText>
                  {t("label.available")}
                </Component.DescriptionInputText>
              </Component.RowContainer>
              <Component.EditarIngressoInput
                required
                min={0}
                type="number"
                name="qty"
                value={chooseNumberLimit(
                  setIntOrNull(ticketDataToModal.qty),
                  0,
                  Number.MAX_SAFE_INTEGER
                )}
                onChange={(e) =>
                  updateData(
                    e,
                    chooseNumberLimit(
                      setIntOrNull(e.target.value),
                      0,
                      Number.MAX_SAFE_INTEGER
                    )
                  )
                }
                className="form-control"
              />
            </div>
            <div style={{ gridArea: "priceInput" }}>
              <Component.RowContainer>
                <Component.DescriptionInputText>
                  {t("label.sell-value")}
                </Component.DescriptionInputText>
              </Component.RowContainer>
              <Component.ValueInputContainer className="d-flex flex-row form-control p-0">
                <span
                  style={{ padding: "0 5px 0 10px" }}
                  className="d-flex justify-content-center align-items-center"
                >
                  {currencySymbol}
                </span>
                <Component.EditarIngressoInput
                  style={{ outline: 0, border: "none" }}
                  required
                  type="number"
                  name="price"
                  value={ticketDataToModal.price}
                  onChange={updateData}
                />
              </Component.ValueInputContainer>
            </div>
            <div style={{ gridArea: "minBuy" }}>
              <Component.RowContainer>
                <Component.DescriptionInputText>
                  {t("label.min-buy")}
                </Component.DescriptionInputText>
              </Component.RowContainer>
              <Component.EditarIngressoInput
                required
                min={1}
                type="number"
                name="min_purchase"
                value={chooseNumberLimit(
                  setIntOrNull(ticketDataToModal.min_purchase || 1),
                  1,
                  Number.MAX_SAFE_INTEGER
                )}
                onChange={(e) =>
                  updateData(
                    e,
                    chooseNumberLimit(
                      setIntOrNull(e.target.value),
                      1,
                      Number.MAX_SAFE_INTEGER
                    )
                  )
                }
                className="form-control"
              />
            </div>
            <div style={{ gridArea: "maxBuy" }}>
              <Component.RowContainer>
                <Component.DescriptionInputText>
                  {t("label.max-buy")}
                </Component.DescriptionInputText>
              </Component.RowContainer>
              <Component.EditarIngressoInput
                required
                min={1}
                type="number"
                name="max_purchase"
                value={chooseNumberLimit(
                  setIntOrNull(ticketDataToModal.max_purchase || 5),
                  1,
                  Number.MAX_SAFE_INTEGER
                )}
                onChange={(e) =>
                  updateData(
                    e,
                    chooseNumberLimit(
                      setIntOrNull(e.target.value),
                      1,
                      Number.MAX_SAFE_INTEGER
                    )
                  )
                }
                className="form-control"
              />
            </div>
            <div style={{ gridArea: "selectPonto" }}>
              <Component.DescriptionInputText>{t("label.channels")}</Component.DescriptionInputText>
              <Component.PontoSelectContainer
                name="ticket_sale_channel_ids"
                value={ticketDataToModal.ticket_sale_channel_ids}
                isMulti={true}
                placeholder={t("placeholder.channels")}
                //@ts-ignore
                allowSelectAll={true}
                closeMenuOnSelect={false}
                hideSelectedOptions={false}
                onChange={(event) =>
                  updateData(
                    { target: { name: "ticket_sale_channel_ids" } },
                    event
                  )
                }
                options={saleChannels.map((item) => ({
                  //@ts-ignore
                  value: item.id,
                  //@ts-ignore
                  label: item.name,
                }))}
              />
            </div>
            <div style={{ gridArea: "switchCPF" }}>
              <Component.DescriptionInputText style={{ paddingBottom: SPACINGS.space2 }}>
                {t("label.limit")}
              </Component.DescriptionInputText>
              <Component.SwitchContainer>
                <Switch
                  handleDiameter={16}
                  onColor="#75d1f2"
                  onHandleColor={COLORS.middleBlue}
                  offColor={COLORS.weakGray}
                  offHandleColor={COLORS.gray}
                  height={12}
                  width={28}
                  name="cpf_limit"
                  onChange={updateCPFLimit}
                  checked={!!ticketDataToModal.cpf_limit}
                  uncheckedIcon={false}
                  boxShadow="0px 1px 5px rgba(0, 0, 0, 0.6)"
                  checkedIcon={false}
                />
                <Component.LimitText
                  style={{
                    color: ticketDataToModal.cpf_limit
                      ? COLORS.middleBlue
                      : COLORS.darkGray,
                  }}
                >
                  {t(ticketDataToModal.cpf_limit ? "limited" : "unlimited")}
                </Component.LimitText>
              </Component.SwitchContainer>
            </div>
            <div style={{ gridArea: "maxCPF" }}>
              <Component.RowContainer>
                <Component.DescriptionInputText>
                  {t("label.limit-quantity")}
                </Component.DescriptionInputText>
              </Component.RowContainer>
              <Component.CustomInput
                disabled={!ticketDataToModal.cpf_limit}
                required
                min={1}
                type="number"
                name="cpf_max_purchase"
                value={chooseNumberLimit(
                  setIntOrNull(ticketDataToModal.cpf_max_purchase),
                  1,
                  Number.MAX_SAFE_INTEGER
                )}
                onChange={(e) =>
                  updateData(
                    e,
                    chooseNumberLimit(
                      setIntOrNull(e.target.value),
                      1,
                      Number.MAX_SAFE_INTEGER
                    )
                  )
                }
                className="form-control"
              />
            </div>
            <div style={{ gridArea: "description" }}>
              <Component.DescriptionInputText>
                {t("label.description")}
              </Component.DescriptionInputText>

              <Component.CustomInput
                type="text"
                name="description"
                value={ticketDataToModal.description}
                onChange={updateData}
                className="form-control"
              />
            </div>
            <Component.ErroText
              style={{
                gridArea: "erroText",
              }}
            >
              {error && error}
            </Component.ErroText>
            <Component.SubmitButtonContainer style={{ gridArea: "submitButton" }}>
              <Component.SubmitButton
                disabled={
                  isSubmitting ||
                  !ticketDataToModal.name ||
                  !ticketDataToModal.qty
                }
                className="btn btn-primary c3 btn-block"
                onClick={salvar}
                type="button"
              >
                <Component.SubmitButtonText>{t("button.save")}</Component.SubmitButtonText>
              </Component.SubmitButton>
            </Component.SubmitButtonContainer>
          </Component.InfoLoteContainer>
        </Component.InputContainer>
      </Component.ModalContainer>
    </Component.ModalComponent>
  );
}

