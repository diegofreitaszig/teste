import React from "react";
import { Container } from "./styles";

type Props = {
  isActive: boolean;
  isUnavailable: boolean;
  onClick: () => void;
  pageNumber: string | number;
  title: string;
  description: string;
};

export const SideCard = ({
  isActive,
  isUnavailable,
  onClick,
  pageNumber,
  title,
  description,
}: Props) => {
  return (
    <Container
      onClick={!isUnavailable ? onClick : undefined}
      isActive={isActive}
      isUnavailable={isUnavailable}
    >
      <div className={`content`}>
        <span className="bullet">{pageNumber}</span>
        <span className="title">{title}</span>
      </div>
      <span>
        <small>{description}</small>
      </span>
    </Container>
  );
};
