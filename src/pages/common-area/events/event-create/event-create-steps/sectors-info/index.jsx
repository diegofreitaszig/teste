import { faInfoCircle } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { createId } from "@paralleldrive/cuid2";
import React, { useState } from "react";

// Mask
import { percentageMask } from "mask";

// Components
import { faTimesCircle } from "@fortawesome/free-regular-svg-icons";
import { toast } from "react-toastify";
import { useRecoilState } from "recoil";
import EventCreateHeader from "../../event-create-header";
import { sectorsSelector } from "../../store";

// Extra
let container;

export function validateStep2(data) {
  let error = 0;

  if (data.sectors.length <= 0) {
    container.error("Crie pelo menos um setor!");
    return false;
  }

  if (data.lots.length <= 0) {
    container.error("Crie pelo menos um Lote!");
    return false;
  }

  if (data.ticketTypes.length <= 0) {
    container.error("Crie pelo menos um tipo de ingresso!");
    return false;
  }

  data.ticketTypes.forEach((item, i) => {
    if (!item.name || item.name === "") {
      container.error(
        "Todos os tipos de ingresso devem possuir uma nomeclatura!"
      );
      error++;
      return false;
    }

    if (i !== 0 && item.discount === "") {
      container.error(
        "Tipos diferentes do comum devem possuir uma quantidade de desconto!"
      );
      error++;
      return false;
    }
  });

  if (error === 0) {
    return true;
  }
}

const SectorsInformation = () => {
  const [formData, setFormData] = useRecoilState(sectorsSelector);

  const [{ lot: lotError, sector: sectorError }, setErrors] = useState({
    sector: "",
    lot: "",
  });
  const [sectorValue, setSectorValue] = useState("");
  const [lotValue, setLotValue] = useState("");
  const handleAddSector = () => {
    if (!sectorValue) {
      setErrors((prev) => ({ ...prev, sector: "Nome do setor é obrigatório" }));
      return;
    }
    const sectorExists = formData.sectors.some(
      (sector) => sector.name === sectorValue.trim()
    );
    if (sectorExists) {
      setErrors((prev) => ({
        ...prev,
        sector: "Setor já existe",
      }));
      return;
    }
    setFormData((prev) => ({
      ...prev,
      sectors: [...prev.sectors, { id: createId(), name: sectorValue }],
    }));
    setSectorValue("");
  };
  const handleRemoveSector = (id) => {
    setFormData((prev) => {
      if (prev.sectors.length <= 1) {
        toast.error("Você deve deixar pelo menos 1 setor configurado");
        return prev;
      }
      return {
        ...prev,
        sectors: prev.sectors.filter((sector) => sector.id !== id),
      };
    });
  };

  const handleAddLot = () => {
    if (!lotValue) {
      setErrors((prev) => ({ ...prev, lot: "Nome do lote é obrigatório" }));
      return;
    }
    setFormData((prev) => ({
      ...prev,
      lots: [...prev.lots, { id: createId(), name: lotValue }],
    }));
    setLotValue("");
  };
  const handleRemoveLot = (id) => {
    setFormData((prev) => {
      if (prev.lots.length <= 1) {
        toast.error("Você deve deixar pelo menos 1 lote configurado");
        return prev;
      }
      return {
        ...prev,
        lots: prev.lots.filter((lot) => lot.id !== id),
      };
    });
  };

  return (
    <>
      <EventCreateHeader />
      <div className="mt-4 event-step" id="create-event-1">
        <div className="col-12 pl-0">
          <div className="card mt-0">
            <div className="card-body">
              <b>Configurações de Ingressos</b>
              <hr />
              <div className="form-row">
                <div className="form-group col-md-9">
                  <label className="form-label">Setores</label>
                  <span className="tips">
                    <FontAwesomeIcon icon={faInfoCircle} />
                    <div className="tips-content">
                      São as divisões dentro de um evento para casos onde são
                      cobrados valores diferentes para cada tipo de ingresso.
                      Exemplo: "Pista" e "Open Bar". Caso não haja divisão
                      dentro do evento, você pode deixar o setor "Geral" ou
                      qualquer outro que desejar como padrão.
                    </div>
                  </span>
                  <input
                    className={`form-control ${
                      sectorError ? "is-invalid" : ""
                    }`}
                    value={sectorValue}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        handleAddSector();
                      }
                    }}
                    onChange={(e) => {
                      setSectorValue(e.target.value);
                      setErrors((prev) => ({ ...prev, sector: "" }));
                    }}
                    placeholder="Nome do setor...ex: Open Bar, Pista, Camarote"
                  />
                  {sectorError && (
                    <div className="invalid-feedback">{sectorError}</div>
                  )}
                </div>
                <div className="col-md-3">
                  <label className="form-label">&nbsp;</label>
                  <button
                    className="btn c1"
                    style={{ width: "100%" }}
                    onClick={handleAddSector}
                  >
                    Adicionar setor
                  </button>
                </div>
              </div>
              <div className="form-row espacamento-top2 mb-3">
                <div className="col-md-12">
                  <div className="input-group">
                    <div className="event-tags">
                      <span className="inputs mr-2" id="inputTags">
                        Setores criados:
                      </span>
                      {formData.sectors.length > 0 &&
                        formData.sectors.map((sec, i) => (
                          <span
                            id={`sec-${sec.name}`}
                            key={sec.id}
                            className="event-tag"
                            style={{ borderRadius: 10 + "rem" }}
                          >
                            {sec.name}
                            <FontAwesomeIcon
                              className="ml-2"
                              style={{ cursor: "pointer" }}
                              onClick={() => handleRemoveSector(sec.id)}
                              icon={faTimesCircle}
                            />
                          </span>
                        ))}
                    </div>
                  </div>
                </div>
              </div>
              <hr />
              <div className="form-row">
                <div className="form-group col-md-9">
                  <label className="form-label">Lotes</label>
                  <span className="tips">
                    <FontAwesomeIcon icon={faInfoCircle} />
                    <div className="tips-content">
                      Os lotes definem as mudanças de valores nos ingressos de
                      um evento. Exemplo: "Lote promocional" a R$ 80,00, "1º
                      lote" a R$ 100,00. Você pode definir quantos lotes forem
                      necessários para as mudanças de valores. (lembre-se que o
                      lote de ordem 1 será o primeiro a ser colocado a venda, e
                      os outros entrarão após)
                    </div>
                  </span>
                  <input
                    className={`form-control ${lotError ? "is-invalid" : ""}`}
                    value={lotValue}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        handleAddLot();
                      }
                    }}
                    onChange={(e) => {
                      setLotValue(e.target.value);
                      setErrors((prev) => ({ ...prev, lot: "" }));
                    }}
                    placeholder="Nome do setor...ex: Open Bar, Pista, Camarote"
                  />
                  {lotError && (
                    <div className="invalid-feedback">{lotError}</div>
                  )}
                </div>
                <div className="col-md-3">
                  <label className="form-label">&nbsp;</label>
                  <button
                    className="btn c1"
                    style={{ width: "100%" }}
                    onClick={handleAddLot}
                  >
                    Adicionar lote
                  </button>
                </div>
              </div>
              <div className="form-row espacamento-top2 mb-3">
                <div className="col-md-12">
                  <div className="input-group">
                    <div className="event-tags">
                      <span className="inputs mr-2" id="inputTags">
                        Lotes criados:
                      </span>
                      {formData.lots?.length > 0 &&
                        formData.lots.map((lot, i) => (
                          <span
                            id={`lot-${lot.name}`}
                            key={lot.id}
                            className="event-tag"
                            style={{ borderRadius: 10 + "rem" }}
                          >
                            {lot.name}
                            <FontAwesomeIcon
                              className="ml-2"
                              style={{ cursor: "pointer" }}
                              onClick={() => handleRemoveLot(lot.id)}
                              icon={faTimesCircle}
                            />
                          </span>
                        ))}
                    </div>
                  </div>
                </div>
              </div>
              <hr />
              <div className="form-row mb-2">
                <div className="col-md-9">
                  <b>Tipo de Ingressos</b>
                  <span className="tips">
                    <FontAwesomeIcon icon={faInfoCircle} />
                    <div className="tips-content">
                      São as opções de compra que um comprador pode ter, como
                      por exemplo "Inteira" e "Meia entrada", onde se definem os
                      percentuais de desconto para cada um. Exemplo: "Meia
                      entrada" tem por lei 50% de desconto em cima do valor do
                      ingresso "Inteira". Você também pode criar outros tipos
                      como "Meia solidária", "OAB" ou quaisquer outros grupos de
                      ingresso que queira oferecer.
                    </div>
                  </span>
                </div>
                <div className="col-md-3">
                  <button
                    className="btn c1"
                    style={{ width: "100%" }}
                    onClick={() => {
                      setFormData((prev) => {
                        return {
                          ...prev,
                          ticketTypes: prev.ticketTypes.concat({
                            id: createId(),
                            name: "",
                            discount: 0,
                          }),
                        };
                      });
                    }}
                  >
                    Adicionar novo tipo
                  </button>
                </div>
              </div>
              {formData.ticketTypes.length > 0 &&
                formData.ticketTypes.map((ticketType, ticketIndex) => (
                  <div
                    key={ticketType.id}
                    className="form-row create-ticket-type"
                  >
                    <div className="col-md-9 mb-3">
                      <div className="input-group">
                        <div className="input-group-prepend">
                          {ticketIndex > 0 ? (
                            <span
                              className="red-button input-group-text inputs"
                              id="inputTags"
                            >
                              <FontAwesomeIcon
                                icon={faTimesCircle}
                                onClick={() => {
                                  setFormData((prev) => ({
                                    ...prev,
                                    ticketTypes: prev.ticketTypes.filter(
                                      (t) => t.id !== ticketType.id
                                    ),
                                  }));
                                }}
                              />
                            </span>
                          ) : (
                            <span
                              className="red-button input-group-text inputs"
                              id="inputTags"
                            >
                              <FontAwesomeIcon
                                className="red-button disabled"
                                icon={faTimesCircle}
                              />
                            </span>
                          )}
                        </div>
                        <input
                          className="form-control"
                          value={ticketType.name}
                          placeholder="ex: Inteira, Meia.."
                          onChange={(e) => {
                            setFormData((prev) => ({
                              ...prev,
                              ticketTypes: prev.ticketTypes.map((type) => {
                                if (type.id === ticketType.id) {
                                  return {
                                    ...ticketType,
                                    name: e.target.value,
                                  };
                                } else {
                                  return type;
                                }
                              }),
                            }));
                          }}
                        />
                      </div>
                    </div>

                    <div className="col-md-3 mb-3">
                      <div className="input-group">
                        <div className="input-group-prepend">
                          <span
                            className="input-group-text inputs"
                            id="inputTags"
                          >
                            %
                          </span>
                        </div>
                        <input
                          className="form-control"
                          type="text"
                          value={
                            ticketType.discount !== 0
                              ? ticketType.discount
                              : undefined
                          }
                          max="100"
                          min="0"
                          placeholder="Desconto (porcentagem) ex: 10"
                          disabled={ticketIndex === 0}
                          onChange={(e) => {
                            setFormData((prev) => ({
                              ...prev,
                              ticketTypes: prev.ticketTypes.map((type) => {
                                if (type.id === ticketType.id) {
                                  return {
                                    ...type,
                                    discount: percentageMask(e.target.value),
                                  };
                                }
                                return type;
                              }),
                            }));
                          }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SectorsInformation;
