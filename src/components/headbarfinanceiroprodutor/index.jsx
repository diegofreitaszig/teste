import React from "react";
import "./styles.css";

export default function HeadFinProd() {
  return (
    <div id="navigationheader" className="shadow-sm">
      <div className="menu content">
        <ul className="nav justify-content">
          <li className="nav-item">
            <a
              className="nav-link ativo"
              id="pills-home-tab"
              data-toggle="pill"
              href="#pills-home"
              role="tab"
              aria-controls="pills-home"
              aria-selected="true"
            >
              visão geral
            </a>
          </li>
          <li className="nav-item">
            <a
              className="nav-link"
              id="pills-profile-tab"
              data-toggle="pill"
              href="#pills-profile"
              role="tab"
              aria-controls="pills-profile"
              aria-selected="false"
            >
              repasses e tranferências
            </a>
          </li>
          {/* <li className="nav-item">
            <a
              className="nav-link"
              id="pills-contact-tab"
              data-toggle="pill"
              href="#pills-contact"
              role="tab"
              aria-controls="pills-contact"
              aria-selected="false"
            >
              lançamentos futuros
            </a>
          </li> */}
        </ul>
      </div>
    </div>
  );
}
