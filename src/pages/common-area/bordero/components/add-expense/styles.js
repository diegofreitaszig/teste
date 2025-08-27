import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;

  header {
    width: 100%;
    height: 3.8rem;
    justify-content: space-between;
    display: flex;
    align-items: center;
    padding: 0 24px;
		border: 1px solid #d3d2d9;
    > div {
      cursor: pointer;
    }
    h1 {
			margin: 0;
      font-size: 14px;
      color: #525059;
      line-height: 21px;
      font-weight: 600;
    }
  }
`;
