import { createId } from "@paralleldrive/cuid2";
import { IdType } from "pages/common-area/events/event-create/types";
import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import ChevronDown from "assets/icons/chevron-down-outlined.svg?react";
import ChevronUp from "assets/icons/chevron_up.svg?react";
import TicketIcon from "assets/icons/ticket-icon-mini.svg?react";
import { SectorsContainer } from "./styles";
import { TicketTypeBtn } from "./ticket-type-btn";
import { formatCurrency } from "utils/currencies";
import { useCurrencyEventContext } from "contexts/currency-event-context";

type TicketType = {
  id: IdType;
  name: string;
  price: number | string;
  isSelected: boolean;
  discount: number;
};

type Lot = {
  id: IdType;
  name: string;
  ticketTypes: TicketType[];
};

type ClickParams = {
  ticketTypeId: IdType;
  lotId: IdType;
  isSelected: boolean;
};

type Props = {
  sectorName: string;
  lots: Lot[];
  onClick?: (params: ClickParams) => void;
  sectorAmount: number;
};

export const SectorsLotsContainer: React.FC<Props> = ({
  lots,
  sectorName,
  onClick,
  sectorAmount,
}) => {
  const [open, setOpen] = useState(true);
  const [contentHeight, setContentHeight] = useState(0);
  const contentRef = useRef(null);
  const { t } = useTranslation();

  useEffect(() => {
    if (contentRef.current) {
      // Access the height of the element
      const height = contentRef.current.offsetHeight;
      setContentHeight(height);
    }
  }, []);

  const { currency } = useCurrencyEventContext();

  return (
    <SectorsContainer open={open} contentHeight={contentHeight}>
      <button
        className="sector-container"
        onClick={() => setOpen(!open)}
        type="button"
      >
        <div className="sector-title-content">
          <h2 className="sector-title">{sectorName}</h2>
          <button className="tickets-icon" type="button">
            <TicketIcon />
            <p>
              {t("events:createEvent.daysSessions.drawer.sectorAvailable", {
                count: sectorAmount,
              }).toUpperCase()}
            </p>
          </button>
        </div>
        <div>{open ? <ChevronUp /> : <ChevronDown />}</div>
      </button>
      <div ref={contentRef} className="lots-container">
        {lots.map((lot) => {
          return (
            <div key={lot.id} className="lot-container" ref={contentRef}>
              <h3 className="lot-name">{lot.name}</h3>
              <div className="tickets-container">
                {lot.ticketTypes.map((ticketType) => {
                  const price: number = Number(
                    typeof ticketType.price === "string"
                      ? ticketType.price.replace(",", ".")
                      : ticketType.price
                  );
                  return (
                    <TicketTypeBtn
                      key={createId()}
                      text={`${ticketType.name} (${formatCurrency(price, {
                        isCents: false,
                        currency,
                      })})`}
                      isActive={ticketType.isSelected}
                      onClick={(isActive) =>
                        onClick({
                          lotId: lot.id,
                          ticketTypeId: ticketType.id,
                          isSelected: isActive,
                        })
                      }
                    />
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </SectorsContainer>
  );
};
