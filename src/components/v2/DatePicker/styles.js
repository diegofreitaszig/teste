import styled from "styled-components";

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
    z-index: 1;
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
    svg {
      cursor: pointer;
    }
  }

  .react-datepicker__day-names,
  .react-datepicker__week {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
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
    display: flex;
    flex-direction: column;
    gap: 4px;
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
    margin: 0;
    line-height: 150%;

    border-radius: 0.5rem;
    background: #c8e6fa80;
    align-items: center;
    justify-content: center;
    display: flex;

    &:hover {
      border-radius: 0.5rem;
      background: #1c70e9;
      color: #fff;
    }
  }

  .react-datepicker__day--disabled {
    color: #767380;
    background: #eae9ed;
    &:hover {
      color: #767380;
      background: #eae9ed;
    }
  }

  .react-datepicker__day--outside-month {
    color: #767380;
    background: transparent;
    &:hover {
      color: #767380;
      background: transparent;
    }
  }

  .highlight-day {
    background: rgba(200, 230, 250, 0.5);
    color: #171719;

    &:hover {
      color: #fff;
      background: #1c70e9;
    }
  }

  .react-datepicker__day--selected {
    color: #fff;
    background: #1c70e9;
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
    position: absolute;
    top: 84px;
  }

  @media (min-width: 400px) {
    .react-datepicker__week {
      justify-content: space-between;
    }
  }

  position: absolute;
  z-index: 1;
  overflow: visible;
`;
