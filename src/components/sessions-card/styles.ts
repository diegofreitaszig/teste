import styled from "styled-components";

export const Container = styled.div<{
  hasSession: boolean;
}>`
  cursor: pointer;
  display: flex;
  flex: 1 1 207px;
  width: 100%;
  max-height: 82px;
  height: 82px;
  padding: 1rem;
  border-radius: 8px;
  border: ${({ hasSession }) =>
    hasSession
      ? "1px solid var(--border-default, #d3d2d9);"
      : "1px dashed var(--border-default, #d3d2d9)"};
  background: var(--surface-action-secondary, #fff);
  gap: 1rem;
  transition: 0.1s;

  .ticket-amount {
    display: flex;
    gap: 8px;
    .dot-container {
      display: flex;
      align-items: center;
      justify-content: center;
      .dot {
        width: 4px;
        height: 4px;
        background-color: #767380;
        border-radius: 50%;
      }
    }
  }

  .content {
    all: unset;
    width: 100%;
    display: flex;
    justify-content: space-between;
  }

  .edit-pencil {
    opacity: 0;
    transition: 0.2s;
    display: flex;
    align-items: center;
    @media (max-width: 695px) {
      display: none;
    }
  }
  &:hover {
    .edit-pencil {
      opacity: 1;
    }
    transition: 0.2s;
    border-color: ${({ hasSession }) => (!hasSession ? "#2075F4" : "")};
    background: ${({ hasSession }) => (!hasSession ? "#C8E6FA" : "")};
  }

  &:active {
    background: ${({ hasSession }) => (hasSession ? "#eae9ed" : "")};
  }
`;

export const Line = styled.div`
  width: 0.125rem;
  background-color: #0050c3;
  height: 100%;
`;

export const SessionSpan = styled.p`
  color: var(--text-paragraph-lower-con, #525059);
  font-family: Lato;
  font-size: 14px;
  font-style: normal;
  font-weight: 700;
  line-height: 150%; /* 21px */
  /* white-space: nowrap; */
`;

export const TicketAmount = styled.p`
  color: var(--text-paragraph-lower-con, #525059);
  font-family: Lato;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 150%; /* 21px */
  /* white-space: nowrap; */
`;

export const AddSessionBtn = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: 100%;
  height: 100%;
  p {
    color: #2075f4;
    font-family: Lato;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 150%; /* 21px */
  }
`;

export const ContentContainer = styled.div`
  display: flex;
  gap: 1rem;
  width: 100%;
`;
