import styled from "styled-components";

const getTemplaceColums = (leftIcon, rightIcon) => {
  if (leftIcon && rightIcon) {
    return "2.5rem 1fr 2.5rem";
  }
  if (leftIcon) {
    return "2.5rem 1fr";
  }
  if (rightIcon) {
    return "1fr 2.5rem";
  }
  return "1fr";
};

export const Container = styled.div`
  .react-datepicker__navigation {
    border: 0.45rem solid transparent;
  }
  .react-datepicker__year-option {
    background: #f5f5f7;
    color: #fff;
    font-weight: 600;
  }

  .react-datepicker {
    border-radius: var(--border-radius-sm, 0.5rem);
    border: 1px solid var(--border-default, #d3d2d9);
  }

  .react-datepicker__year-read-view--selected-year {
    color: #fff;
    font-weight: 600;
  }

  .react-datepicker__year-read-view--down-arrow {
    border-top-color: #12263f;
    /* background: transparent !important; */
  }
  .react-datepicker__navigation--next {
    border-left-color: #12263f;
    background: transparent !important;
  }

  .react-datepicker__navigation--previous {
    left: 0px;
    border-right-color: #12263f;
    background: transparent !important;
  }

  .react-datepicker__navigation--next--with-time:not(
      .react-datepicker__navigation--next--with-today-button
    ) {
    right: 85px !important;
  }

  .react-datepicker-popper {
    z-index: 20000 !important;
    margin-left: ${({ marginLeft }) => marginLeft};
    margin-left: ${({ marginRight }) => marginRight};
  }

  .react-datepicker-popper[data-placement^="bottom"]
    .react-datepicker__triangle {
    display: none;
  }
  .react-datepicker-wrapper,
  .react-datepicker__input-container {
    display: inline-block;
    width: 100%;
  }
  .react-datepicker__current-month {
    color: var(--text-heading, #171719);
    /* base/label/sm */
    font-family: Lato;
    font-size: 0.875rem;
    font-style: normal;
    text-transform: capitalize;
    font-weight: 700;
    line-height: 150%; /* 1.3125rem */
    padding: 0.5rem 1rem;
  }
  .react-datepicker-time__header,
  .react-datepicker-year-header {
    font-size: 0.944rem;
    text-transform: capitalize;
    margin-top: 0;
    color: white;
    font-weight: bold;
    font-size: 0.944rem;
    color: #171719;
  }
  .react-datepicker__day-names {
    border: none;
  }

  .datepicker-custom-header {
    padding: 0.5rem 1rem;
  }

  .react-datepicker__day--disabled {
    color: #767380;
  }

  .react-datepicker__day-names,
  .react-datepicker__week {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.25rem;
    width: 100%;
  }

  .react-datepicker__day-names {
    gap: 0.4rem;
  }

  .react-datepicker__day-name {
    display: inline-block;
    text-align: center;
    margin: 0.166rem;
    text-transform: capitalize;
    padding: 0.5rem;
    color: #171719;
    font-family: Lato;
    font-size: 0.75rem;
    font-style: normal;
    font-weight: 700;
    line-height: 150%;
  }
  .react-datepicker-wrapper input[type="text"] {
    border: none;
    width: 100%;
  }

  .react-datepicker__month {
    margin: 0;
    padding: 1rem;
  }

  .react-datepicker__month-container {
    border-radius: 0;
  }

  .react-datepicker__today-button {
    background-color: #f5f5f7;
    color: #fff;
    font-size: 0.944rem;
    font-weight: bold;
    /* padding: 0.35rem 0; */
    border: none;
  }

  .react-datepicker__day {
    font-family: Lato;
    font-size: 0.75rem;
    font-style: normal;
    font-weight: 700;
    width: 1.875rem;
    height: 1.875rem;
    padding: var(--spacing-2x, 0.5rem);
    line-height: 150%; /* 1.125rem */
  }

  .react-datepicker__day:hover {
    border-radius: 0.5rem;
  }

  .react-datepicker__day--selected {
    background-color: #1C70E9;
    border-radius: 0.5rem;
  }

  .react-datepicker__header {
    text-align: center;
    background-color: #f5f5f7;
    border-bottom: none;
    border-top-left-radius: 0.5rem;
    border-top-right-radius: 0.5rem;
    padding-top: 0;
    position: relative;
  }
  .react-datepicker-popper {
    z-index: 500000;
  }
  .date-container {
    width: 100%;
    display: flex;
    align-items: center;
    cursor: pointer;
  }

  @media (max-width: 768px) {
   .react-datepicker__week {
    gap: 0.5rem;
   } 
  }

  @media (min-width: 400px) {
   .react-datepicker__week {
    justify-content: space-between;
   } 
  }

  input {
    padding: ${({ hasChild }) => (hasChild ? undefined : "0.375rem 0.75rem")};
    border: none;
    outline: none;
    width: 100%;
    background: transparent;
    ::placeholder {
      color: #9e9e9e !important;
    }
  }

  width: 100%;
  height: 2.5rem;
  align-items: center;
  display: grid;
  grid-template-columns: ${({ leftIcon, rightIcon }) =>
    getTemplaceColums(leftIcon, rightIcon)};
  border: 1px solid #ced4da;
  overflow: hidden;
  line-height: 1.5;
  border-radius: 4px;
  background: ${({ disabled }) => (disabled ? "#f3f6f9" : "#fff")};
  background-clip: padding-box;
  transition: border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;
  :hover {
    border-color: ${({ disabled, error }) =>
      disabled ? "" : error ? "#f73016" : "#80c2e9"};
  }

  border-color: ${({ isActive, error }) =>
    error ? "#f73016" : isActive && !error && "#86b7fe"};
  outline: 0;
  box-shadow: ${({ isActive }) => isActive && "0 0 0.3rem #86b7fe"};
`;

export const LeftIcon = styled.div`
  background: ${({ hasChild }) => (hasChild ? undefined : "#f3f6f9")};
  width: ${({ hasChild }) => (hasChild ? undefined : "2.5rem")};
  display: flex;
  min-height: max-content;
  height: 100%;
  cursor: pointer;
  align-items: center;
  justify-content: center;
  /* flex-grow: 1; */
  border-right: ${({ hasChild }) =>
    hasChild ? undefined : "1px solid #d1d1d1"};
`;
export const RightIcon = styled.div`
  cursor: pointer;
  background: ${({ hasChild }) => (hasChild ? undefined : "#f3f6f9")};
  width: ${({ hasChild }) => (hasChild ? undefined : "2.5rem")};
  display: flex;
  min-height: max-content;
  height: 100%;
  align-items: center;
  justify-content: center;
  /* flex-grow: 1; */
  border-left: ${({ hasChild }) =>
    hasChild ? undefined : "1px solid #d1d1d1"};
`;
