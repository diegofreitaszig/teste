import React from "react";
import cn from "classnames";
import { Control } from "react-hook-form";
import { Controller } from "react-hook-form";

import { capitalizeFirstWord } from "utils/str-format";

import "./styles.css";

interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "name"> {
  name: string;
  label?: string;
  control: Control<any>;
  error?: string;
  isRequired?: boolean;
  className?: string;
  showErrorMessage?: boolean;
  helpTooltip?: string;
  icon?: React.ReactNode;
}

const Input: React.FC<InputProps> = ({
  control,
  error,
  name,
  isRequired,
  label,
  className,
  showErrorMessage = true,
  helpTooltip,
  icon,
  ...props
}) => {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <div
          className={cn(
            "custom-input",
            { "custom-input--error": error },
            { "custom-input--icon": icon },
            className
          )}
        >
          {label && (
            <label htmlFor={name}>
              {isRequired && <span>*</span>}
              {label}
            </label>
          )}
          {helpTooltip && props.disabled && (
            <span className="custom-input-help-tooltip">{helpTooltip}</span>
          )}
          {icon && <div className="custom-input-icon">{icon}</div>}
          <input id={name} {...field} {...props} />
          {error && showErrorMessage && (
            <span className="custom-input-message">
              {capitalizeFirstWord(error)}
            </span>
          )}
        </div>
      )}
    />
  );
};

export default Input;
