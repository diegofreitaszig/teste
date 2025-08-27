/* eslint-disable */

import Check from "../../assets/icons/Check.svg?react";
import React from "react";
import Switch from "react-switch";
import "./styles.css";

export default function ToggleSwitch(props) {
  const {
    checked,
    onChange,
    disabled = false,
    classname,
    height,
    width,
    onColor,
    offColor = "#B7B6BF",
  } = props;

  return (
    <div id="switch-button">
      <Switch
        {...props}
        onChange={onChange}
        checked={checked}
        onColor={onColor || "#00C67F"}
        uncheckedIcon
        className={classname}
        disabled={disabled}
        height={height}
        width={width}
        offColor={offColor}
        handleDiameter={22}
        checkedIcon={
          <div className="switch-icon">
            <img src={Check} alt="check icon" />
          </div>
        }
      />
    </div>
  );
}
