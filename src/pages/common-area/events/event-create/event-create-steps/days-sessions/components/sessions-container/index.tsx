import React, { ReactNode } from "react";
import { Container, Title } from "./styles";

type Props = {
  title: string;
  children: ReactNode;
};

export const SessionsContainer: React.FC<Props> = ({ title, children }) => {
  return (
    <Container>
      <div className="row margin-0">
        <Title>{title}</Title>
        <div className="col-12">
          <div className="row">{children}</div>
        </div>
      </div>
    </Container>
  );
};
