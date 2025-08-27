import styled from "styled-components";

export const TicketBtn = styled.button<{ isActive?: boolean }>`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0rem 0.5rem;
  height: 1.8125rem;
  width: fit-content;
  background: ${({ isActive }) =>
    isActive ? "var(--surface-callout-primary, #C8E6FA)" : "#FFF"};
  border: ${({ isActive }) =>
    isActive
      ? "1px solid var(--border-focus, #0050C3)"
      : "1px solid var(--border-divider, #D3D2D9)"};
  border-radius: 5px;
  > p {
    color: #171719;

    /* base/paragraph/sm */
    font-family: Lato;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 150%; /* 21px */
    margin: 0;
  }
  &:hover {
    background: ${({ isActive }) => (!isActive ? "#f5f5f7" : "")};
  }
  :active {
    background: #eae9ed;
  }
`;

export const SectorsContainer = styled.div<{
  open: boolean;
  contentHeight: number;
}>`
  overflow: ${({ open }) => (open ? undefined : "hidden")};
  border: 1px solid #d3d2d9;
  border-radius: 0.5rem;
  max-height: ${({ open, contentHeight }) =>
    open ? `${contentHeight + 500}px` : "48px"};
  transition: all 0.2s ease-in-out;
  ::-webkit-scrollbar {
    width: 0;
    height: 0;
    display: none;
  }

  .sector-container {
    width: 100%;
    border: none;
    background: none;
    height: 3rem;
    border-bottom: 1px solid #d3d2d9;
    display: flex;
    align-items: center;
    padding: 0 0.75rem;
    justify-content: space-between;

    .sector-title-content {
      margin: 0;
      display: flex;
      align-items: center;
    }

    .tickets-icon {
      all: unset;
      margin-left: 0.875rem;
      display: flex;
      align-items: center;
      p {
        all: unset;
        font-family: Lato;
        font-weight: 400;
        font-size: 12px;
        line-height: 14.4px;
        letter-spacing: 0px;
        text-align: center;
        color: #525059;
        margin-left: 0.5rem;
      }
    }

    .sector-title {
      color: var(--text-label-lower-con, #3a3940);
      /* base/label/sm */
      font-family: Lato;
      font-size: 14px;
      font-style: normal;
      font-weight: 700;
      line-height: 150%; /* 21px */
      margin: 0;
      border-right: 1px solid #d3d2d9;
      padding-right: 0.5rem;
      font-family: Lato;
      line-height: 21px;
      letter-spacing: 0px;
    }
  }

  .lot-container {
    padding: 0.75rem;
  }

  .lot-name {
    color: #525059;
    /* base/paragraph/sm */
    font-family: Lato;
    font-size: 14px;
    font-style: normal;
    line-height: 150%; /* 21px */
    margin: 0;
    font-weight: 700;
    letter-spacing: 0px;
  }

  .tickets-container {
    display: flex;
    gap: 0.5rem;
    flex-wrap: wrap;
    margin-top: 0.5rem;
  }
`;
