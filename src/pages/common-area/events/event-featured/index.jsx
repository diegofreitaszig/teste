import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import Api from "../../../../services/api";
import Swal from "sweetalert2";

export default function EventFeatured() {
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [position, setPosition] = useState("");
  const [status, setStatus] = useState("");
  const [ids, setIds] = useState("");
  const [edicao, setEdicao] = useState(false);

  const urlParams = new URLSearchParams(window.location.search);
  const event_id = urlParams.get("event_id");

  const enviaDestaque = (e) => {
    let data = { start, end, position, event_id };
    e.preventDefault();
    if (start === "" || end === "" || position === "") {
      Swal.fire({
        title: "Cadastro incompleto!",
        icon: "warning",
        text: "Preencha todos os dados antes de salvar!",
      });
    } else {
      Api.post("event/destaque", data)
        .then((res) => {
          Swal.fire({
            title: "Sucesso",
            icon: "success",
            text: "Evento destacado no site com sucesso!",
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#95aac9",
            confirmButtonText: "Ok",
          }).then((result) => {
            window.location.pathname = "/eventos";
          });
        })
        .catch(() => {
          Swal.fire({
            title: "Erro",
            icon: "Error",
            text: "Evento não destacado, verifique o formulário",
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#95aac9",
            confirmButtonText: "Ok",
          });
        });
    }
  };

  const autalizaDestaque = (e) => {
    e.preventDefault();
    let data = { ids, start, end, position, event_id, status }; //
    if (start === "" || end === "" || position === "" || status === "") {
      Swal.fire({
        title: "Cadastro incompleto!",
        icon: "warning",
        text: "Preencha todos os dados antes de salvar!",
      });
    } else {
      Api.post("event/destaque/edit", data)
        .then((res) => {
          Swal.fire({
            title: "Sucesso",
            icon: "success",
            text: "Evento destacado no site com sucesso!",
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#95aac9",
            confirmButtonText: "Ok",
          }).then((result) => {
            window.location.pathname = "/eventos";
          });
        })
        .catch(() => {
          Swal.fire({
            title: "Erro",
            icon: "Error",
            text: "Evento não destacado, verifique o formulário",
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#95aac9",
            confirmButtonText: "Ok",
          });
        });
    }
  };

  useEffect(() => {
    if (event_id) {
      Api.get("destaque/evento/" + event_id)
        .then((res) => {
          if (res.data.start) {
            setEdicao(true);
          }
          setStart(res.data.start);
          setEnd(res.data.end);
          setPosition(res.data.position);
          setStatus(res.data.status);
          setIds(res.data.ids);
        })
        .catch(() => {
          Swal.fire({
            title: "Erro",
            icon: "Error",
            text: "Erro ao puxar informações de destaque deste evento",
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#95aac9",
            confirmButtonText: "Ok",
          });
        });
    }
  }, [event_id]);

  return (
    <>
      {" "}
      <div className="page-title shadow-sm">
        <h2>Evento</h2>
        <p>Destacar um evento no site</p>
      </div>
      <div className="content mt-4">
        <div id="voltar" align="left">
          <NavLink to="/eventos">
            <i className="cor-azul">
              <FontAwesomeIcon icon={faArrowLeft} /> Voltar{" "}
            </i>
          </NavLink>
        </div>
        <div className="card-content">
          <div className="row">
            <div className="col-md-6">
              <label htmlFor="start">Data inicial</label>
              <input
                type="date"
                className="form-control"
                name="start"
                placeholder="Início da divulgação"
                required
                value={start}
                onChange={(event) => setStart(event.target.value)}
              />
            </div>
            <div className="col-md-6">
              <label htmlFor="end">Data final</label>
              <input
                type="date"
                className="form-control"
                name="end"
                placeholder="Fim da divulgação"
                required
                value={end}
                onChange={(event) => setEnd(event.target.value)}
              />
            </div>
          </div>

          <div className="row">
            {edicao ? (
              <>
                <div className="col-md-6">
                  <label htmlFor="locais">Posicionamento</label>
                  <select
                    className="form-control"
                    name="locais"
                    required
                    value={position}
                    onChange={(event) => setPosition(event.target.value)}
                  >
                    <option value="">Selecione</option>
                    <option value="0">Somente Banner</option>
                    <option value="1">Somente meio do site</option>
                    <option value="2">Banner e meio do site</option>
                  </select>
                </div>
                <div className="col-md-6">
                  <label htmlFor="locais">Status</label>
                  <select
                    className="form-control"
                    name="locais"
                    required
                    value={status}
                    onChange={(event) => setStatus(event.target.value)}
                  >
                    <option value="">Selecione</option>
                    <option value="ACTIVE">Ativo</option>
                    <option value="DESACTiVE">Desativado</option>
                  </select>
                </div>
              </>
            ) : (
              <div className="col-md-12">
                <label htmlFor="locais">Posicionamento</label>
                <select
                  className="form-control"
                  name="locais"
                  required
                  value={position}
                  onChange={(event) => setPosition(event.target.value)}
                >
                  <option value="">Selecione</option>
                  <option value="0">Somente Banner</option>
                  <option value="1">Somente meio do site</option>
                  <option value="2">Banner e meio do site</option>
                </select>
              </div>
            )}
          </div>
        </div>

        <div className="row mt-4">
          <div className="col-md-3">
            {edicao ? (
              <button onClick={autalizaDestaque} className="btn btn-primary">
                Editar
              </button>
            ) : (
              <button onClick={enviaDestaque} className="btn btn-primary">
                Salvar
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
