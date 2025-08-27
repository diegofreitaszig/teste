import styled from "styled-components";

export const Container = styled.div`
  margin: 0;
  padding: 8px 0;
  .head {
    background: #ffffff;
    height: 3rem;
    padding: 1rem;
    border-top-right-radius: 8px;
    border-top-left-radius: 8px;
    .title {
      font-family: Roboto;
      font-weight: 700;
      font-size: 13.2px;
      line-height: 15.84px;
      letter-spacing: 0%;
    }
  }
  .help-text {
    margin-top: 1.25rem;
    font-family: Roboto;
    font-weight: 400;
    font-size: 14px;
    line-height: 22.5px;
    letter-spacing: 0%;
    a {
      cursor: pointer;
      text-decoration: underline;
      text-decoration-style: solid;
      text-decoration-thickness: Auto;
      color: #2c7be5;
    }
  }
`;
