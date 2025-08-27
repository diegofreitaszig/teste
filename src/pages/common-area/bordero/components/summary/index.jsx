import React from "react";
import { Container } from "./styles";
import { SummaryRow } from "../summary-row";
export const Summary = ({ data }) => {
  const { totalRevenue, totalDeductions, netTotal, totalAlreadyTransferred, pendingToReceive } = data;
  return (
    <Container>
      <header>
        <h1>Resumo</h1>
        <div className="summary-dot" />
        <p>EM ANDAMENTO</p>
      </header>
      <div className="content">
        <SummaryRow
          amount={totalRevenue}
          borderBottom
          description="Receita total"
          variant="positive"
        />
        <SummaryRow
          amount={totalDeductions}
          borderBottom
          description="Deduções totais"
          variant="negative"
        />
        <SummaryRow
          amount={netTotal}
          borderBottom
          description="Total líquido"
          variant="neutral"
        />
        <SummaryRow
          amount={totalAlreadyTransferred}
          borderBottom
          description="Total já repassado"
          variant="negative"
        />
        <SummaryRow
          amount={pendingToReceive}
          description="Pendente a receber"
          variant="neutral"
        />
      </div>
    </Container>
  );
};
