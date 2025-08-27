import styled from "styled-components";

const summaryBgColors = {
  positive: "#CEF2E5",
  negative: "#FFE1D7",
  neutral: "#F5F5F7",
};
const summaryTxtColors = {
  positive: "#00C67F",
  negative: "#F53C5A",
  neutral: "#767380",
};

export const Container = styled.div`
  background-color: ${({ variant }) => summaryBgColors[variant]};
  width: 40px;
  height: 40px;
  border-radius: 80px;
  display: flex;
  justify-content: center;
  align-items: center;
  color: ${({ variant }) => summaryTxtColors[variant]};
  font-size: 16px;
  line-height: 18px;
  font-weight: 700;
`;
