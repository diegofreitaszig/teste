import { Container } from "./styles";
import React from "react";

const summaryChars = {
  positive: "+",
  negative: "-",
  neutral: "=",
};

/**
 * @typedef {Object} SummarySymbolProps
 * @property {string} variant
 * @param {SummarySymbolProps} props
 */
export const SummaryDot = ({ variant }) => {
  return (
    <Container variant={variant}>
      {summaryChars[variant]}
    </Container>
  );
};
