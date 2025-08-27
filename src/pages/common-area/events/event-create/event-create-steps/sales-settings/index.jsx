import { faMapMarkerAlt } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import SuperCheckbox from "components/super-checkbox";
import React from "react";
import { useRecoilState } from "recoil";
import EventCreateHeader from "../../event-create-header";
import { sectorsSelector } from "../../store";

const SalesSettings = () => {
  const [state, setState] = useRecoilState(sectorsSelector);
  const { sectorTickets } = state;

  return (
    <>
      <EventCreateHeader
        title="3. Configurações gerais"
        text="configure suas vendas. <a href='/evento-help' target='_blank'>Saiba mais como configurar.</a>"
      ></EventCreateHeader>

      <div className="mt-4 event-step">
        <div className="col-12 pl-0">
          <div className="card mt-0">
            <div className="card-body">
              <b>Configurações dos ingressos</b>
              <hr />
              <p className="form-label">
                Selecione os tipos de ingresso disponiveis para cada setor.
              </p>
              {sectorTickets.map((sector, sector_i) => (
                <form key={sector_i}>
                  <div className="form-row">
                    <div className="col-md-12 mb-2 form-label">
                      <FontAwesomeIcon icon={faMapMarkerAlt} />
                      &nbsp;
                      {sector.name}
                    </div>
                  </div>
                  <div className="pl-2 border-left">
                    <div className="tickets-inputs">
                      <div className="row p-2">
                        {sector.tickets.map((type, type_i) => (
                          <div
                            key={type_i}
                            className="mt-1 col-md-3"
                            style={{ maxWidth: "200px" }}
                          >
                            <SuperCheckbox
                              name={`ticketType-${type_i}`}
                              value={type.isActive}
                              label={type.name}
                              callback={() => {
                                const newSectorTickets = sectorTickets.map(
                                  (secTicket, sectorIndex) => {
                                    if (sectorIndex === sector_i) {
                                      return {
                                        ...secTicket,
                                        tickets: secTicket.tickets.map(
                                          (ticket, ticketId) => {
                                            if (ticketId === type_i) {
                                              return {
                                                ...ticket,
                                                isActive: !ticket.isActive,
                                              };
                                            }
                                            return ticket;
                                          }
                                        ),
                                      };
                                    }
                                    return secTicket;
                                  }
                                );
                                setState((prev) => ({
                                  ...prev,
                                  sectorTickets: newSectorTickets,
                                }));
                              }}
                              space={true}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </form>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SalesSettings;
