import React from "react";
import { useTranslation } from "react-i18next";
import { formattedHour, LanguageOptions } from "utils/date-helper";
import AddCircle2 from "../../assets/icons/addCircle2.svg?react";
import BluePencil from "../../assets/icons/editPencil-blue.svg?react";
import {
  AddSessionBtn,
  Container,
  Line,
  SessionSpan,
  TicketAmount,
  ContentContainer,
} from "./styles";

type EmptyCard = {
  isEmpty?: true;
  onClick?: () => void;
};

type CardProps = {
  isEmpty?: false;
  startTime: Date;
  endTime: Date;
  onClick?: () => void;
  linkedTicketsAmount: number;
  linkedLotsAmount: number;
};

type Props = EmptyCard | CardProps;

export const SessionCard: React.FC<Props> = ({ ...props }) => {
  const {
    t,
    i18n: { language },
  } = useTranslation();
  return (
    <Container onClick={props.onClick} hasSession={!props.isEmpty}>
      {!!props.isEmpty ? (
        <AddSessionBtn>
          <AddCircle2 fill="#2075f4" />
          <p>{t("events:createEvent.daysSessions.sessionCard.addSession")}</p>
        </AddSessionBtn>
      ) : (
        <ContentContainer>
          <Line />
          <div className="content">
            <div>
              <SessionSpan>
                {formattedHour(
                  (props as CardProps).startTime,
                  language as LanguageOptions
                )}{" "}
                -{" "}
                {formattedHour(
                  (props as CardProps).endTime,
                  language as LanguageOptions
                )}
              </SessionSpan>
              <div className="ticket-amount">
                <TicketAmount>
                  {t("events:createEvent.daysSessions.sessionCard.tickets", {
                    count: (props as CardProps).linkedTicketsAmount,
                  })}
                </TicketAmount>
                <div className="dot-container">
                  <span className="dot" />
                </div>
                <TicketAmount>
                  {t("events:createEvent.daysSessions.sessionCard.lots", {
                    count: (props as CardProps).linkedLotsAmount,
                  })}
                </TicketAmount>
              </div>
            </div>
            <div className="edit-pencil">
              <BluePencil />
            </div>
          </div>
        </ContentContainer>
      )}
    </Container>
  );
};
