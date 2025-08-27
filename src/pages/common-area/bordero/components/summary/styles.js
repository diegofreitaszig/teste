import styled from "styled-components";

export const Container = styled.div`
  grid-area: summary;
  display: flex;
  flex-direction: column;
  border: 1px solid #eae9ed;
  border-radius: 8px;
  height: 580px;
  width: 275px;
  background: #fff;
  padding: 1.5rem 0;
  position: sticky;
  top: 0.5rem;

  header {
    display: flex;
    justify-content: center;
    width: 100%;
    height: 30px;
    gap: 8px;
    align-items: center;

    h1 {
      margin: 0;
      font-size: 20px;
      font-family: "Lato", sans-serif;
      font-weight: 700;
      line-height: 30px;
      color: #171719;
    }

    .summary-dot {
      height: 8px;
      width: 8px;
      border-radius: 50%;
      background-color: #f3af00;
    }

    p {
      margin: 0;
      font-size: 12px;
      line-height: 14.14px;
      color: #3a3940;
    }
  }

  .content {
    padding: 1rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
`;