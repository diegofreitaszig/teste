import styled from "styled-components";

export const Container = styled.div`
  border-top: ${({ borderTop }) => (borderTop ? "1px solid #eae9ed" : "none")};
  border-bottom: ${({ borderBottom }) => (borderBottom ? "1px solid #eae9ed" : "none")};
  height: 86px;
  display: flex;
  align-items: center;
	gap: 1rem;
  h1 {
    margin: 0;
    font-size: 20px;
    line-height: 30px;
    font-weight: 700;
    color: #171719;
    font-family: "Lato", sans-serif;
  }
  p {
    margin: 0;
    font-size: 16px;
    line-height: 24px;
    font-weight: 400;
    color: #767380;
  }
`;