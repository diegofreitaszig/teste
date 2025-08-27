import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faExclamation } from "@fortawesome/free-solid-svg-icons";

const EventCreateHeader = () => {
  return (
    <>
      <div className="alert alert-primary mt-2 mb-4 mr-3" role="alert">
        <span className="icon-circle-sm">
          <FontAwesomeIcon icon={faExclamation} />
        </span>
        <span>
          Você está no novo módulo de criação de evento. Para sair da criação e
          <a href="/eventos">
            <u> retornar ao seu painel, clique aqui.</u>
          </a>
        </span>
      </div>
    </>
  );
};

export default EventCreateHeader;
