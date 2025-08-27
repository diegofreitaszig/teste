import { faCheckCircle, faCircle } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "./styles.css";
import React from "react";

const SuperRadioButton = (props) => {
  function callback(newValue) {
    if (props.disabled) return;
    props.callback(newValue);
  }

  return (
    <>
      {!props.space && <label className="form-label">&nbsp;</label>}
      <div
        className={`custom-input-option radio-container ${
          props.className || ""
        } ${props.value === props.requiredValue ? "active" : ""} ${
          props.disabled ? "disabled" : ""
        }`}
        onClick={(e) => {
          callback(props.requiredValue);
        }}
      >
        {props.value === props.requiredValue ? (
          <FontAwesomeIcon icon={faCheckCircle} />
        ) : (
          <FontAwesomeIcon icon={faCircle} />
        )}{" "}
        <p className="value-label">{props.label}</p>
      </div>
    </>
  );
};

export default SuperRadioButton;
