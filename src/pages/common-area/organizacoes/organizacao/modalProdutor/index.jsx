import React, { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser } from "@fortawesome/free-solid-svg-icons";
// import { phoneMask, cpfMask } from "mask.js";
import api from "services/api";
import { useOnClickOutside } from "App";
// eslint-disable-next-line no-unused-vars
import moment from "moment";
import Swal from "sweetalert2";

export default function ModalProdutor(props) {
  // Click outside
  let ref = useRef();
  useOnClickOutside(ref, () => fechaModal());

  const [nome, setNome] = useState("");
  const [sobrenome, setSobrenome] = useState("");
  // const [cpf, setCpf] = useState('')
  const [email, setEmail] = useState("");
  // const [telefone, setTelefone] = useState('')
  const [erronome, setErroNome] = useState(false);
  const [errosobrenome] = useState(false);
  const [erroevent, setErroEvent] = useState(false);
  // const [errocpf, setErroCpf] = useState(false)
  const [erroemail, setErroEmail] = useState(false);
  // const [errotelefone, setErroTelefone] = useState(false)
  const [organization, setOrganization] = useState(null);
  const [desabilita, setDesabilita] = useState(false);
  const [events, setEvents] = useState([]);
  const [event_id, setEvent] = useState(0);

  const fechaModal = () => {
    props.retornoVisivel(false);
    let obj = document.getElementsByClassName("side-modal");
    obj[0].classList.remove("side-modal-visible");
    setSobrenome("");
    setNome("");
    setEmail("");
    setEvent("");
    setDesabilita(false);
  };

  const salvar = () => {
    let avisos = "";
    if (!nome) {
      avisos += "Campo nome é obrigatório. ";
      setErroNome(true);
    } else {
      setErroNome(false);
    }
    if (!email) {
      avisos += "Campo E-mail é obrigatório. ";
      setErroEmail(true);
    } else {
      setErroEmail(false);
    }

    if (props.type !== "producer") {
      if (event_id === 0 || event_id === "") {
        avisos += "Favor atrelar a um evento!";
        setErroEvent(true);
      } else {
        setErroEvent(false);
      }
    }

    if (avisos !== "") {
      toast.error(avisos);
      return;
    }
    let data = { nome, sobrenome, email, organization, event_id };

    if (props.type === "producer") {
      api
        .post("/producer", data)
        .then((res) => {
          if (
            res.data.message ===
            "Usuário já atrelado como produtor nesta organização!"
          ) {
            toast.error(res.data.message);
          } else {
            toast.success(res.data.message);
            fechaModal();
          }
        })
        .catch((err) => {
          toast.error(err.data.message);
        });
    } else {
      const dataCol = { nome, sobrenome, email, event_id };

      api
        .post("collaborators", dataCol)
        .then((res) => {
          if (res.data.message === "Usuário já atrelado a este evento!") {
            toast.error(res.data.message);
          } else {
            toast.success(res.data.message);
          }
          fechaModal();
        })
        .catch((err) => {
          toast.error(err.data.message);
        });
    }
  };

  const verificaEmail = (email) => {
    api
      .get(`/verify/user/${email}`)
      .then((res) => {
        if (res.data) {
          setNome(res.data.first_name);
          setSobrenome(res.data.last_name);
          setDesabilita(true);
        } else {
          setDesabilita(false);
        }
      })
      .catch(() => {
        Swal.fire({
          title: "Ops!",
          icon: "error",
          text: "Ocorreu um erro interno, por favor tente novamente",
          confirmButtonText: "Ok",
        });
      });
  };
  useEffect(() => {
    setOrganization(props.organizacao);
    let obj = document.getElementsByClassName("side-modal");
    // eslint-disable-next-line react/prop-types
    if (props.visivel) {
      obj[0].classList.remove("side-modal-hidden");
    } else {
      obj[0].classList.add("side-modal-hidden");
    }

    api
      .get(`organizations/listEvents/${props.organizacao}`)
      .then((res) => {
        setEvents(res.data);
      })
      .catch(() => {
        Swal.fire({
          title: "Ops!",
          icon: "error",
          text: "Ocorreu um erro interno, por favor tente novamente",
          confirmButtonText: "Ok",
        });
      });
  }, [props.visivel, props.organizacao]);

  return (
    <div
      id="alert-messages"
      ref={ref}
      className="shadow side-modal side-modal-hidden"
    >
      <div className="card-header">
        <h4 className="card-header-title">
          <FontAwesomeIcon icon={faUser} className="ml-2 mr-2" />{" "}
          {props.type === "producer"
            ? "Adicionar produtor"
            : "Adicionar colaborador"}
        </h4>
        <button
          onClick={() => fechaModal()}
          type="button"
          className="close"
          data-dismiss="modal"
          aria-label="Close"
        >
          <span aria-hidden="true">×</span>
        </button>
      </div>
      <div className="col-12 mt-4">
        <div className="form-row">
          <div className="form-group col-12">
            {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}
            <label>E-mail</label>
            <input
              required
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => verificaEmail(email)}
              className={erroemail ? "form-control is-invalid" : "form-control"}
            />
          </div>
          <div
            className={
              props.type === "collaborator"
                ? "form-group col-4"
                : "form-group col-6"
            }
          >
            {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}
            <label>Nome</label>
            <input
              required
              type="text"
              value={nome}
              disabled={desabilita}
              onChange={(e) => setNome(e.target.value)}
              className={erronome ? "form-control is-invalid" : "form-control"}
            />
          </div>
          <div
            className={
              props.type === "collaborator"
                ? "form-group col-4"
                : "form-group col-6"
            }
          >
            {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}
            <label>Sobrenome</label>
            <input
              required
              type="text"
              value={sobrenome}
              disabled={desabilita}
              onChange={(e) => setSobrenome(e.target.value)}
              className={
                errosobrenome ? "form-control is-invalid" : "form-control"
              }
            />
          </div>
          {props.type === "collaborator" ? (
            <div className=" col-4">
              {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}
              <label>evento</label>
              <select
                value={event_id}
                className={
                  erroevent ? "form-control is-invalid" : "form-control"
                }
                onChange={(events) => setEvent(parseInt(events.target.value))}
              >
                <option value="">Selecione</option>
                {events.map((events) => (
                  <option key={events.id} value={events.id}>
                    {events.name +
                      " " +
                      moment(events.start_date).format("DD/MM/YYYY")}
                  </option>
                ))}
              </select>
            </div>
          ) : (
            ""
          )}
          <div className="form-group col-6 offset-6">
            <button onClick={() => salvar()} className="btn btn-primary c3">
              Adicionar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
