import React from "react";
import styled from "styled-components";
import Packages from "assets/icons/packages.svg?react";
import { useTranslation } from "react-i18next";

interface EmptyStateProps {
  title?: string;
  description?: string;
  icon?: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
}

export default function EmptyState({ title, description, icon: Icon }: EmptyStateProps) {
  const { t } = useTranslation("global");
  return (
    <EmptyStateWrapper>
      {Icon ? <Icon /> : <Packages />}
      <EmptyStateTitle>{title || t("emptyStateTitle")}</EmptyStateTitle>
      <EmptyStateDescription>
        {description || t("emptyStateDescription")}
      </EmptyStateDescription>
    </EmptyStateWrapper>
  );
}

const EmptyStateWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

const EmptyStateTitle = styled.h3`
  color: var(--text-label-lower-con, #3a3940);
  text-align: center;

  /* base/heading/xs-heavy */
  font-family: Lato;
  font-size: 1.125rem;
  font-style: normal;
  font-weight: 700;
  line-height: 150%; /* 1.6875rem */
`;

const EmptyStateDescription = styled.p`
  color: var(--text-paragraph-lower-con, #525059);
  text-align: center;

  /* base/paragraph/md */
  font-family: Lato;
  font-size: 1rem;
  font-style: normal;
  font-weight: 400;
  line-height: 150%; /* 1.5rem */
`;
