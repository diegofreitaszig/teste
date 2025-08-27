import React from "react";
import cn from "classnames";
import { Control } from "react-hook-form";
import { Controller } from "react-hook-form";

import { capitalizeFirstWord } from "utils/str-format";

import "./styles.css";

interface InputProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  name: string;
  label?: string;
  control: Control<any>;
  error?: string;
  isRequired?: boolean;
  className?: string;
}

const InputTextarea: React.FC<InputProps> = ({
  control,
  error,
  name,
  isRequired,
  label,
  className,
  ...props
}) => {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <div
          className={cn(
            "custom-textarea",
            { "custom-textarea--error": error },
            className
          )}
        >
          {label && (
            <label htmlFor={name}>
              {isRequired && <span>*</span>}
              {label}
            </label>
          )}

          <textarea id={name} {...field} {...props} />
          {error && (
            <span className="custom-textarea-message">
              {capitalizeFirstWord(error)}
            </span>
          )}
        </div>
      )}
    />
  );
};

export default InputTextarea;
