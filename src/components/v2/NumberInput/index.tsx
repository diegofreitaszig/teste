import cn from "classnames";
import React from "react";
import { Control, Controller } from "react-hook-form";

import NumberFormat, { NumberFormatProps } from "react-number-format";
import "./styles.css";

interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "name">,
    Omit<NumberFormatProps, keyof React.InputHTMLAttributes<HTMLInputElement>> {
  name: string;
  label?: string;
  control: Control<any>;
  error?: string;
  isRequired?: boolean;
  className?: string;
  showErrorMessage?: boolean;
  helpTooltip?: string;
  numberFormat?: NumberFormatProps;
}

const NumberInput: React.FC<InputProps> = ({
  control,
  error,
  name,
  isRequired,
  label,
  className,
  showErrorMessage = true,
  helpTooltip,
  numberFormat,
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
          <NumberFormat
            id={name}
            placeholder={props.placeholder}
            {...field}
            {...numberFormat}
          />
          {error && showErrorMessage && (
            <span className="custom-input-message">{error}</span>
          )}
        </div>
      )}
    />
  );
};

export default NumberInput;
