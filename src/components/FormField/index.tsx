import React from "react";
import Form from "react-bootstrap/Form";

import "./styles.css";

interface Props {
  label: React.ReactNode;
  errorMessage?: string;
  children: React.ReactNode;
  controlId: string;
  classNameGroup: string;
  classNameLabel: string;
  isRequired?: boolean;
}

const FormField: React.FC<Props> = ({
  label,
  errorMessage,
  children,
  controlId,
  classNameGroup,
  classNameLabel,
  isRequired,
}) => {
  return (
    <Form.Group className={classNameGroup} controlId={controlId}>
      <Form.Label className={classNameLabel}>
        {isRequired && <span className="is-required-field">*</span>}
        {label}
      </Form.Label>
      {children}
      {errorMessage && (
        <Form.Control.Feedback type="invalid">
          {errorMessage}
        </Form.Control.Feedback>
      )}
    </Form.Group>
  );
};

export default FormField;
