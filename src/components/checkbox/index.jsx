import React from "react";
import PropTypes from "prop-types";

Checkbox.propTypes = {
  value: PropTypes.bool,
  checked: PropTypes.bool,
  className: PropTypes.string,
  onChange: PropTypes.func,
  name: PropTypes.string,
  disabled: PropTypes.bool,
};

export default function Checkbox(props) {
  const { value, checked, className, onChange, name, disabled } = props;
  return (
    <input
      type="checkbox"
      className={className}
      name={name}
      disabled={disabled}
      value={value}
      onChange={onChange}
      checked={checked}
    />
  );
}
