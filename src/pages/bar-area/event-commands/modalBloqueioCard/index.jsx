import React, { useEffect, useState } from "react";
import Api from "../../../../services/api";

export default function ModalBloqueioCard(props) {
  const [status, setStatus] = useState("modal-hidden");
  const [telephone, setTelephone] = useState("");
  const [identify, setIdentify] = useState("");
  const [error, setError] = useState("");
  const closeModal = () => {
    setStatus("");
    props.setShowB("modal-hidden");
    setError("");
  };
  useEffect(() => {
    setStatus(props.status);
  }, [props.dados, props.status]);

  useEffect(() => {}, [props.status]);

  const bloqueiaCartao = (e) => {
    e.preventDefault();
    let dados = { telephone, identify, event_id: props.dados.event_id };
    Api.post("bloquear/cartao", dados)
      .then((res) => {
        props.detailStateCallback(res.data.message);
        closeModal();
      })
      .catch((err) => {
        setError(err.response.data.message);
      });
  };
  return (
    <div className={`shadow side-modal ${status}`} role="dialog">
      <div className="w-100 mt-2">
        <div className="card-header">
          <h4 className="card-header-title">Bloqueio de comanda</h4>
          <button
            type="button"
            className="close"
            data-dismiss="modal"
            aria-label="Close"
            onClick={(e) => closeModal(e)}
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <div className="m-3">
          {error && <p style={{ color: "red" }}>{error}</p>}
          <input
            className="form-control mb-3"
            placeholder="Número do cartão"
            onChange={(event) => setIdentify(event.target.value)}
          />
          <input
            className="form-control mb-3"
            placeholder="Telefone do cliente"
            onChange={(event) => setTelephone(event.target.value)}
          />
          <div className="d-flex justify-content-end">
            <button
              className="btn btn-primary c3 col-md-4 col-12"
              onClick={(event) => bloqueiaCartao(event)}
            >
              Bloquear
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
