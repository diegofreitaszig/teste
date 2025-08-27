import React from "react";
import { useCreateEvent } from "../event-create-context";
import { SideCard } from "./side-card";
import { Container } from "./styles";

const EventCreateSide = () => {
  const {
    navigate,
    tab,
    validationStore,
    formState: { hasManySectors },
  } = useCreateEvent();

  return (
    <>
      {tab !== "publishedEvent" && (
        <Container>
          <div className="head">
            <h4 className="title">Passos para criação</h4>
          </div>
          <div>
            <div>
              <SideCard
                isActive={tab === "basicInfo"}
                pageNumber={1}
                title={"Dados básicos"}
                onClick={() => navigate("basicInfo")}
                hasManySectors={hasManySectors}
              />

              <SideCard
                isActive={tab === "description"}
                pageNumber={2}
                title={"Descrição do evento"}
                onClick={() => {
                  if (validationStore.basicInfo) navigate("description");
                }}
                isUnavailable={!validationStore.basicInfo}
                hasManySectors={hasManySectors}
              />
              <SideCard
                isActive={tab === "sectors"}
                pageNumber={3}
                title={"Setores, lotes e tipos"}
                onClick={() => {
                  if (validationStore.description) navigate("sectors");
                }}
                isUnavailable={!validationStore.description}
                hasManySectors={hasManySectors}
              />
              {hasManySectors && (
                <SideCard
                  isActive={tab === "salesSettings"}
                  isUnavailable={!validationStore.sectors}
                  onClick={() => {
                    if (validationStore.basicInfo && validationStore.sectors)
                      navigate("salesSettings");
                  }}
                  title={"Configurações Gerais."}
                  pageNumber={4}
                  hasManySectors={hasManySectors}
                />
              )}
              <SideCard
                pageNumber={hasManySectors ? 5 : 4}
                isActive={tab === "pricesAndAmount"}
                isUnavailable={
                  !validationStore.sectors || !validationStore.basicInfo
                }
                onClick={() => {
                  if (validationStore.basicInfo && validationStore.sectors)
                    navigate("pricesAndAmount");
                }}
                title={"Preços e quantidades"}
                hasManySectors={hasManySectors}
              />
              <SideCard
                pageNumber={hasManySectors ? 6 : 5}
                isActive={tab === "daysAndSessions"}
                isUnavailable={
                  !validationStore.sectors ||
                  !validationStore.basicInfo ||
                  !validationStore.pricesAndAmount
                }
                onClick={() => {
                  if (
                    validationStore.basicInfo &&
                    validationStore.sectors &&
                    validationStore.pricesAndAmount
                  )
                    navigate("daysAndSessions");
                }}
                title={"Datas e horários"}
                hasManySectors={hasManySectors}
              />
              <p className="help-text">
                Precisa de ajuda?{" "}
                <a href="/evento-help" target="_blank">
                  Saiba como configurar o evento
                </a>
              </p>
            </div>
            <div className="step-mobile">
              {tab === "basicInfo" ? (
                <>
                  <span>Dados básicos</span>
                  <span>
                    <small>Cadastro de informações básicas do evento.</small>
                  </span>
                </>
              ) : tab === "sectors" ? (
                <>
                  <span>Setores, lotes e tipos</span>
                  <span>
                    <small>Configure os tipos de ingresso.</small>
                  </span>
                </>
              ) : tab === "salesSettings" ? (
                <>
                  <span>Configurações gerais</span>
                  <span>
                    <small>Configure suas vendas.</small>
                  </span>
                </>
              ) : tab === "pricesAndAmount" ? (
                <>
                  <span>Preços e quantidades</span>
                  <span>
                    <small>
                      Configure os valores e quantidades dos seus ingressos.
                    </small>
                  </span>
                </>
              ) : (
                ""
              )}
            </div>
          </div>
        </Container>
      )}
    </>
  );
};

export default EventCreateSide;
