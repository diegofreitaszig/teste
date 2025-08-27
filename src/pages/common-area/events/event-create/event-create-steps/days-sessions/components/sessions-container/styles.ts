import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  flex-direction: column;

  .margin-0 {
    margin-right: 0;
    margin-left: 0;
  }
`;

export const Title = styled.h2`
  color: var(--text-heading, #171719);

  /* base/label/sm */
  font-family: Lato;
  font-size: 14px;
  font-style: normal;
  font-weight: 700;
  line-height: 150%; /* 21px */
  margin-left: 0.5rem;
`;

export const Content = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;
