import styled from "styled-components";

export const Content = styled.div`
  width: 640px;
  padding: var(--spacing-4x, 16px);
  gap: var(--spacing-4x, 16px);

  @media (max-width: 768px) {
    width: 480px;
    padding: var(--spacing-3x, 12px);
  }

  @media (max-width: 480px) {
    width: 320px;
    padding: var(--spacing-2x, 8px);
    gap: var(--spacing-2x, 8px);
  }
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
  justify-content: space-between;

  > div {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
`;

export const Title = styled.h2`
  color: var(--text-heading, #171719);

  /* base/label/md */
  font-family: Lato;
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: 150%; /* 24px */
  margin: 0;
`;
export const Description = styled.p`
  color: var(--text-paragraph-default, #2f2e33);

  /* base/paragraph/md */
  font-family: Lato;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: 150%; /* 24px */
`;

export const ButtonContent = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
  margin-top: 32px;
`;

export const Button = styled.button`
  display: flex;
  padding: var(--spacing-2x, 8px) var(--spacing-4x, 16px);
  justify-content: center;
  align-items: center;
  gap: var(--spacing-2x, 8px);
  font-weight: 700;
  border-radius: var(--border-radius-sm, 8px);
  border: 1px solid var(--border-default, #d3d2d9);
  background: #ffffff;
  min-width: 100px;

  &:hover {
    border: 1px solid var(--border-default, #d3d2d9);
    background: var(--surface-action-secondary-hover, #eae9ed);
  }

  &:active {
    border: 1px solid var(--border-default, #d3d2d9);
    background: var(--surface-action-secondary-click, #d3d2d9);
  }
`;
