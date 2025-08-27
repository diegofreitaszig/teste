import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  h2 {
    color: var(--text-label-default, #171719);

    /* Headings/Heading 5 - 16px Bold */
    font-family: Lato;
    font-size: 16px;
    font-style: normal;
    font-weight: 700;
    line-height: 150%; /* 24px */
    margin: 0;
  }
  .content {
    padding: 1.5rem;
    overflow-y: scroll;
    scrollbar-width: thin;
  }
  .drawer-session-header {
    padding: 1rem 1.5rem;
    display: flex;
    justify-content: space-between;
    height: auto;
    align-items: center;
    background: #fff;
    border-bottom: 1px solid #d3d2d9;
    .close-icon {
      cursor: pointer;
    }
    h2 {
      color: var(--neutral-color-dark-d-4, #525059);
      /* base/label/sm */
      font-family: Lato;
      font-size: 14px;
      font-style: normal;
      font-weight: 700;
      line-height: 150%; /* 21px */
    }
  }

  .description {
    margin: 0;
    p {
      color: var(--text-label-default, #171719);
      /* base/heading/xs-heavy */
      font-family: Lato;
      font-size: 18px;
      font-style: normal;
      font-weight: 700;
      line-height: 150%;
      margin: 0;
    }
  }

  .session-drawer-content {
    padding: 16px;
    overflow-y: scroll;
    scrollbar-width: thin;
    justify-content: flex-start;
    margin-bottom: 124px;
  }

  .drawer-session-time {
    margin-top: 1.5rem;
  }
  .select-all {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 0.75rem 0;
    > p {
      color: var(--text-label-lower-con, #3a3940);
      text-align: right;

      /* base/paragraph/sm */
      font-family: Lato;
      font-size: 14px;
      font-style: normal;
      font-weight: 400;
      line-height: 150%; /* 21px */
    }
    > div {
      display: flex;
      gap: 0.5rem;
      align-items: center;
      margin: 0;

      label {
        margin: 0;
        color: var(--text-label-lower-con, #3a3940);
        text-align: right;

        /* base/paragraph/sm */
        font-family: Lato;
        font-size: 14px;
        font-style: normal;
        font-weight: 400;
        line-height: 150%; /* 21px */
      }
    }
  }
  #drawer-tickets-content {
    height: auto;
    /* overflow-y: scroll;
    overflow-x: auto; */
    scrollbar-width: none; /* Firefox */
    display: flex;
    flex-direction: column;
    gap: 1rem;
    &::-webkit-scrollbar {
      display: none; /* Chrome, Safari */
    }
  }
  .input-checkbox {
    cursor: pointer;
  }
`;

export const Btn = styled.button`
  :hover {
    opacity: 0.8;
  }
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  color: var(--text-on-contrast-action, #fff);

  /* base/label/md */
  font-family: Lato;
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: 150%; /* 24px */
`;
