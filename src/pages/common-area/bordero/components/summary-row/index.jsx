import { currencyFormatter } from "utils/currency";
import { SummaryDot } from "../sumary-dot";
import { Container } from "./styles";
import React from "react";

export const SummaryRow = ({ borderBottom, borderTop, amount, description, variant }) => {
  return (
    <Container borderBottom={borderBottom} borderTop={borderTop}>
      <SummaryDot variant={variant} />
      <div>
        <h1>{currencyFormatter(amount)}</h1>
        <p>{description}</p>
      </div>
    </Container>
  );
};
