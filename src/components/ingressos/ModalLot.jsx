import React, { useState } from "react";
import PropTypes from "prop-types";
import Modal from "react-modal";
import { toast } from "react-toastify";
import api from "../../services/api";
import { DatePicker } from "components/datepicker";
import moment from "moment-timezone";
import { useTranslation } from "react-i18next";

Modal.setAppElement("#root");
ModalLot.propTypes = {
  toggleFunction: PropTypes.shape({
    isOpen: PropTypes.bool,
    setIsOpen: PropTypes.func,
  }),
  sectorId: PropTypes.string,
  eventId: PropTypes.string,
  setRefetch: PropTypes.func,
  loteNames: PropTypes.arrayOf(PropTypes.string),
};

export default function ModalLot(props) {
  const [error, setError] = useState(false);
  const [blockSubmit, setBlockSubmit] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { t } = useTranslation("components", {
    keyPrefix: "tickets.modal-lot",
  });

  const {
    toggleFunction: { isOpen, setIsOpen },
    sectorId,
    eventId,
    setRefetch,
    loteNames,
  } = props;
  const [lot, setLot] = useState({
    nomeLot: "",
    valueLot: "",
    qtyLot: "",
    expiration: "",
  });

  const updateData = (e) => {
    setLot({
      ...lot,
      [e.target.name]: e.target.value,
    });
  };

  const updateDate = (value) => {
    const timezoneDate = moment.tz(value, "America/Sao_Paulo");
    const formattedDate = timezoneDate.format();
    setLot({
      ...lot,
      expiration: formattedDate,
    });
  };

  const close = () => {
    setIsOpen(false);
    setError(false);
    setIsSubmitting(false);
    setLot({
      qtyLot: "",
      nomeLot: "",
      valueLot: "",
      expiration: "",
    });
  };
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

  function salvar() {
    setError(false);

    if (lot.nomeLot === "") {
      setError(t("error.name-required"));
      return;
    }

    if (lot.valueLot === "") {
      setError(t("error.valueRequired"));
      return;
    } else if (
      parseFloat(lot.valueLot) === NaN ||
      parseFloat(lot.valueLot) < 0
    ) {
      setError(t("error.lotMinValue"));
      return;
    }

    if (lot.qtyLot === "") {
      setError(t("error.ticketQuantityRequired"));
      return;
    } else if (parseInt(lot.qtyLot) === NaN || parseInt(lot.qtyLot) < 0) {
      setError(t("error.ticketMinQuantity"));
      return;
    }

    setIsSubmitting(true);

    const data = {
      event_id: eventId,
      sector_id: sectorId,
      name: lot.nomeLot,
      price: lot.valueLot,
      qty: lot.qtyLot,
      expiration: lot.expiration,
    };

    api
      .post("/lot", data)
      .then(() => {
        toast.success(t("alert.createLot.success"));
        setRefetch(true);
        setTimeout(() => {
          close();
          // eslint-disable-next-line no-magic-numbers
        }, 1000);
      })
      .catch(() => {
        setErrort("alert.createLot.fail");
        setIsSubmitting(false);
      });
  }

  return (
    <Modal
      closeTimeoutMS={500}
      isOpen={isOpen}
      onRequestClose={close}
      className="shadow side-modal"
    >
      <div>
        <div className="card-header">
          <h4 className="card-header-title">{t("createModal.header")}</h4>
          <button
            type="button"
            className="close"
            data-dismiss="modal"
            aria-label="Close"
            onClick={() => close()}
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <div className="card-body">
          <div className="row">
            <div className="col-12 mt-4">
              <div className="form-row">
                <div className="col-sm-6">
                  <span>{t("createModal.label.name")}</span>

                  <input
                    required
                    type="text"
                    name="nomeLot"
                    value={lot.nomeLot}
                    onChange={updateData}
                    className="form-control"
                  />
                </div>
                <div className="col-sm-6 ">
                  <span>{t("createModal.label.quantityLot")}</span>
                  <input
                    required
                    min={0}
                    type="number"
                    name="qtyLot"
                    value={lot.qtyLot}
                    onChange={updateData}
                    className="form-control"
                  />
                </div>
                <div style={{ paddingTop: "10px" }} className="col-sm-6">
                  <span>{t("createModal.label.valueLot")}</span>
                  <input
                    required
                    type="number"
                    name="valueLot"
                    value={lot.valueLot}
                    onChange={updateData}
                    className="form-control"
                  />
                </div>
                <div style={{ paddingTop: "10px" }} className="col-sm-6 ">
                  <DatePicker
                    required
                    value={lot.expiration ? new Date(lot.expiration) : ""}
                    showTimeSelect
                    name="expiration"
                    onChange={updateDate}
                    onKeyDown={(e) => e.preventDefault()}
                    placeholderText={t("components:datepicker.expirationDate")}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-12">
              <div className="form-row">
                <span
                  style={{ paddingLeft: "10px", color: "red", height: "16px" }}
                >
                  {error && error}
                </span>

                <div className="col-12 mt-4">
                  <button
                    disabled={isSubmitting}
                    type="button"
                    onClick={() => salvar()}
                    className="btn btn-primary c3 btn-block"
                  >
                    {t("button.save")}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}
