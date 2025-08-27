import styled from "styled-components";

type Props = {
  isActive?: boolean;
  isUnavailable?: boolean;
};

export const Container = styled.div<Props>`
  cursor: ${({ isUnavailable }) => (isUnavailable ? undefined : "pointer")};
  small {
    color: ${({ isActive }) => (isActive ? " #2C7BE5" : "#89929f")};
  }
  background: ${({ isActive }) => (isActive ? "#F9FBFD" : "#ffffff")};

  padding: 1rem;
  border: 1px solid #edf2f9;
  border-left: 5px solid
    ${({ isActive }) => (isActive ? " #2C7BE5" : "#EDF2F9")};
  width: 100%;
  min-height: 3.875rem;

  .content {
    all: unset;
    flex-wrap: wrap;
    display: flex;
    justify-content: left;
    align-items: center;
  }

  .bullet {
    display: flex;
    justify-content: center;
    align-items: center;
    border: 1px solid ${({ isActive }) => (isActive ? " #2C7BE5" : "#89929f")};
    color: ${({ isActive }) => (isActive ? " #2C7BE5" : "#89929f")};
    border-radius: 30px;
    width: 30px;
    height: 30px;
    cursor: pointer;
    font-family: Roboto;
    font-weight: 400;
    font-size: 15px;
    line-height: 22.5px;
    letter-spacing: 0%;
    margin-right: 1rem;
  }

  .title {
    font-family: Roboto;
    font-weight: 700;
    font-size: 16px;
    line-height: 24px;
    letter-spacing: 0%;
    color: ${({ isActive }) => (isActive ? " #2C7BE5" : "#89929f")};
  }
`;
