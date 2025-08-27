import Close from "../../../../../assets/icons/close.svg?react";
import { Container } from "./styles";
import React from "react";
import PropTypes from "prop-types";
import Input from "components/input";

PropTypes.propTypes = {
  onClickClose: PropTypes.func.isRequired,
};
export const AddExpense = ({ onClickClose }) => {
  return (
    <Container>
      <header>
        <h1>Lançar despesa</h1>
        <div onClick={onClickClose}>
          <Close />
        </div>
      </header>
      <main>
        <Input />
      </main>
    </Container>
  );
};
