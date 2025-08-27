import React from "react";
import "./styles.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {faEnvelope, faBell} from "@fortawesome/free-regular-svg-icons";
import {faExclamation} from "@fortawesome/free-solid-svg-icons";

export default function AlertMessages() {
  return (
    <>
      <div id="alert-messages" className="shadow side-modal">
        <div className="card-header">
            <h4 className="card-header-title"><FontAwesomeIcon icon={faBell} className="ml-2 mr-2" /> Alertas e mensagens</h4>
            <button type="button" className="close" data-dismiss="modal" aria-label="Close"><span aria-hidden="true">×</span></button>
        </div>
        <div className="col-12 mt-4">
            <div className="message-row">
                <span className="message-icon bg-soft-primary"><FontAwesomeIcon icon={faEnvelope} /></span>
                <div className="col ml-n2">
                    <h5 className="mb-1">Novo alerta de mensagem</h5>
                    <p className="small mb-0">Mensagem de notificação de teste do sistema.</p>
                    <p className="message-date">2m ago</p>
                </div>
            </div>
            <div className="message-row">
                <span className="message-icon bg-soft-warning"><FontAwesomeIcon icon={faExclamation} /></span>
                <div className="col ml-n2">
                    <h5 className="mb-1">Nova disputa de compra de R$ 150,00 de "Menos é Mais - Embrazado"!</h5>
                    <p className="small mb-0">O cliente juliocesar@gmail.com entrou com uma disputa de R$ 150,00 referente à compra SHCHDXAD de "Menos é Mais - Embrazado".</p>
                    <p className="message-date">2m ago</p>
                </div>
            </div>
            <div className="message-row">
                <span className="message-icon bg-soft-danger"><FontAwesomeIcon icon={faExclamation} /></span>
                <div className="col ml-n2">
                <h5 className="mb-1">Chargeback de compra de R$ 150,00 de "Menos é Mais - Embrazado"!</h5>
                    <p className="small mb-0">Infelizmente a operadora encerrou a disputa do cliente juliocesar@gmail.com no valor de R$ 150,00 referente à compra SHCHDXAD de "Menos é Mais - Embrazado".</p>
                    <p className="message-date">2m ago</p>
                </div>
            </div>
        </div>
      </div>
    </>
  );
}