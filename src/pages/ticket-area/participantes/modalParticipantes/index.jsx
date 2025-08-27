import React, { useEffect, useState, useRef } from "react";
import Api from "../../../../services/api";
import { useOnClickOutside } from "App";
import "./styles.css";
import moment from "moment";
import Modal from "react-modal";
import { toast } from "react-toastify";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFileDownload,
  faPaperPlane,
  faPencilAlt,
} from "@fortawesome/free-solid-svg-icons";
import Swal from "sweetalert2";
import { useLanguageSettings } from "hooks/language-settings";

const builderTicketUrl = import.meta.env.VITE_TICKET_BUILDER_URL;

const ModalParticipantes = (props) => {
  const [modalIsOpen, setIsOpen] = useState(false);
  const [participante, setParticipante] = useState({});
  const { noCentsCurrencyFormatter } = useLanguageSettings();

  const [infoComprador, setInfoComprador] = useState({
    fullName: "",
    email: "",
    dataHora: "",
    origem: "",
    comissario: "",
    desconto: "",
    codigoTransicao: "",
    ultimosNumeros: "",
    status: "",
  });
  const [infoParticipante, setInfoParticipante] = useState([]);

  function openModal(item) {
    setIsOpen(true);
    setParticipante(item);
  }
  async function closeModal() {
    setIsOpen(false);
  }

  const atualizaTicket = () => {
    let { id, partFname, partLname } = participante;
    Api.post("update/ticket", { ticket: { id, partFname, partLname } })
      .then((res) => {
        toast.success("Ingresso atualizado com sucesso!");
      })
      .catch((e) => {
        toast.error("Erro ao atualizar o ingresso");
      });
  };

  const customStyles = {
    content: {
      top: "50%",
      left: "50%",
      right: "auto",
      bottom: "auto",
      marginRight: "-50%",
      transform: "translate(-40%, -60%)",
      inset: "50% auto auto 50%;",
    },
    overlay: {
      background: "rgba(59, 59, 59, 0.5)",
    },
  };

  useEffect(() => {
    Api.get(`detailsBuyerSalesEvent/${props.participanteId}`)
      .then((res) => {
        setInfoComprador({
          email: res.data.detailsBuyerSalesEvent[0]?.email,
          fullName:
            res.data.detailsBuyerSalesEvent[0]?.first_name +
            " " +
            res.data.detailsBuyerSalesEvent[0]?.last_name,
          telefone: res.data.detailsBuyerSalesEvent[0]?.telephone,
          dataHora: res.data.detailsBuyerSalesEvent[0]?.created_at,
          origem: res.data.detailsBuyerSalesEvent.payment_place,
          codigoDesconto: res.data.detailsBuyerSalesEvent[0]?.discount_code,
          tipoDesconto: res.data.detailsBuyerSalesEvent[0]?.discount_type,
          valorDesconto: res.data.detailsBuyerSalesEvent[0]?.discount_value,
          codigoTransicao: res.data.detailsBuyerSalesEvent[0]?.transaction_id,
          primeirosNumeros:
            res.data.detailsBuyerSalesEvent[0]?.card_firstsnumbers,
          ultimosNumeros: res.data.detailsBuyerSalesEvent[0]?.card_lastsnumbers,
          status: res.data.detailsBuyerSalesEvent[0]?.status,
          comissario: res.data.detailsBuyerSalesEvent[0]?.steward_id,
          nomeComissario:
            res.data.detailsSteward[0]?.first_name +
            " " +
            res.data.detailsSteward[0]?.last_name,
          raw: res.data.detailsBuyerSalesEvent[0],
        });
        setInfoParticipante(res.data.detailsBuyerSalesEvent);
      })
      .catch(() => {
        Swal.fire({
          title: "Ops!",
          icon: "error",
          text: "Ocorreu um erro interno, por favor tente novamente",
          confirmButtonText: "Ok",
        });
      });
  }, [props.participanteId, infoComprador.status]);

  // Click outside
  let ref = useRef();
  useOnClickOutside(ref, () => {
    if (props.status === "modal-show") {
      close();
    }
  });

  function close() {
    props.callback("modal-hidden");
  }
  function openPdf(codigo) {
    const code = Buffer.from(`${codigo}$${props.eventId}`).toString("base64");
    window.open(`${builderTicketUrl}/${code}`);
  }
  return (
    <div className={`shadow side-modal ${props.status}`} role="dialog">
      <div className="w-100 mt-2">
        <div className="card-header">
          <h4 className="card-header-title">
            Informações do Pedido: {infoParticipante[0]?.token_ticket}
          </h4>
          <button
            type="button"
            className="close"
            data-dismiss="modal"
            aria-label="Close"
            onClick={(e) => close(e)}
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <div id="sales-details" className="col-md-12">
          <div className="row">
            <div className="col-md-6 mt-3">
              <div>
                <h6>Comprador: {infoComprador.fullName} </h6>
                <h6>
                  Data e Hora:
                  {moment(infoComprador.dataHora).format("DD/MM/YYYY - HH:mm")}
                </h6>
                <h6>
                  Comissário:{" "}
                  {infoComprador.comissario
                    ? infoComprador.comissario
                    : "Não possui comissário"}
                </h6>
                <h6>
                  {infoComprador.codigoTransicao
                    ? "ID Transação: " + infoComprador.codigoTransicao
                    : ""}
                </h6>
              </div>
            </div>
            <div className="col-md-4 mt-3">
              <div className="col">
                <h6>Email: {infoComprador.email}</h6>
                <h6>Origem: Site</h6>
                <h6>
                  Desconto:{" "}
                  {infoComprador.codigoDesconto
                    ? `${infoComprador.codigoDesconto} - ${
                        infoComprador.tipoDesconto === 1
                          ? `${infoComprador.valorDesconto}%`
                          : `${Number(
                              infoComprador.valorDesconto
                            ).toLocaleString("pt-BR", {
                              style: "currency",
                              currency: "BRL",
                            })}`
                      }`
                    : "Não aplicado"}
                </h6>
                <h6>
                  {infoComprador.primeirosNumeros
                    ? "Números Cartão: " +
                      infoComprador.primeirosNumeros +
                      "***" +
                      infoComprador.ultimosNumeros
                    : ""}
                </h6>
              </div>
            </div>
          </div>
        </div>
        <div className="details-user-table col-md-12 mb-3 mt-3 text-center">
          <h6>Compras no Sistema</h6>
        </div>
        <div className="col-md-12 table-responsive">
          <table className="table table-sm table-bordered">
            <thead className="">
              <tr>
                <th scope="col">Participante</th>
                <th scope="col">Código Ingresso</th>
                <th scope="col">Ingresso</th>
                <th scope="col">Valor Total</th>
                <th scope="col">Checkin</th>
                <th scope="col">Ações</th>
              </tr>
            </thead>
            <tbody>
              {infoParticipante.map((participante, i) => (
                <tr key={i}>
                  <td>
                    {participante.partFname} {participante.partLname}
                  </td>
                  <td>{participante.code}</td>
                  <td>
                    {participante.nameSector} - {participante.nameType} -{" "}
                    {participante.nameLot}
                  </td>
                  <td>{noCentsCurrencyFormatter(participante.value)}</td>
                  <td>
                    {participante.data + participante.hora
                      ? participante.data + " - " + participante.hora
                      : "Não realizado"}
                  </td>
                  <td className="text-center">
                    <FontAwesomeIcon
                      className="custom-control-label"
                      icon={faFileDownload}
                      onClick={() => openPdf(participante.code)}
                    />
                    <FontAwesomeIcon
                      className="custom-control-label ml-2"
                      icon={faPencilAlt}
                      onClick={() => {
                        openModal(participante);
                      }}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="col-md-12">
          <div className="col-md-12">
            <div className="row d-flex justify-content-between">
              <div className="details-user-2 ml-2"></div>
              <div className="details-user-2 mr-2">
                <button
                  className={"btn btn-primary c3"}
                  disabled={infoParticipante.resending}
                  onClick={() => {
                    infoParticipante.resending = true;

                    let cb = (res) => {
                      delete infoParticipante.resending;
                    };

                    Api.post("send/ticket", {
                      order_id: infoParticipante[0]?.id,
                    })
                      .then((res) => {
                        Swal.fire(
                          "Sucesso",
                          "Ingresso reenviado com sucesso!",
                          "success"
                        ).then(cb);
                      })
                      .catch((e) => {
                        Swal.fire("Erro", "err", "error").then(cb);
                      });
                  }}
                >
                  <FontAwesomeIcon icon={faPaperPlane} /> Reenviar ingressos
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Modal
        isOpen={modalIsOpen}
        onRequestClose={closeModal}
        style={customStyles}
        ariaHideApp={false}
        contentLabel="Editar participante do ingresso"
      >
        <div className="row mb-3">
          <div className="col-md-6">
            <label htmlFor="first_name">Nome</label>
            <input
              className="form-control"
              type="text"
              defaultValue={participante.partFname}
              onChange={(e) => {
                participante.partFname = e.target.value;
                setParticipante(participante);
              }}
              id="first_name"
              placeholder="Nome"
            />
          </div>
          <div className="col-md-6">
            <label htmlFor="last_name">Sobrenome</label>
            <input
              className="form-control"
              type="text"
              defaultValue={participante.partLname}
              onChange={(e) => {
                participante.partLname = e.target.value;
                // setprops.dataTicket?(participante);
              }}
              id="last_name"
              placeholder="Sobrenome"
            />
          </div>
        </div>
        <div className="row">
          <div className="col-md-12">
            <button
              className="btn btn-primary c3"
              onClick={() => {
                atualizaTicket();
                closeModal();
              }}
            >
              Editar
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default ModalParticipantes;
