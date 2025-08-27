import React from "react";
import { TicketBtn } from "./styles";

type Props = {
  text: string;
  onClick?: (isActive: boolean) => void;
  isActive?: boolean;
};

export const TicketTypeBtn: React.FC<Props> = ({ text, isActive, onClick }) => {
  return (
    <TicketBtn
      onClick={() => {
        onClick(!isActive);
      }}
      isActive={isActive}
    >
      <p>{text}</p>
    </TicketBtn>
  );
};
