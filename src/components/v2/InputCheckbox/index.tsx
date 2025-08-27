import React from "react";
import cn from "classnames";
import { Control, FieldValues, Path } from "react-hook-form";
import { Controller } from "react-hook-form";

import "./styles.css";

interface InputCheckboxProps<T extends FieldValues>
  extends React.InputHTMLAttributes<HTMLInputElement> {
  name: Path<T>;
  control: Control<T>;
  label?: string;
  isRequired?: boolean;
  className?: string;
  disabled?: boolean;
  defaultChecked?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  checked?: boolean;
  isRounded?: boolean;
  toggleColor?: boolean;
}

const InputCheckbox: React.FC<InputCheckboxProps<FieldValues>> = ({
  control,
  name,
  isRequired,
  label,
  className,
  disabled,
  defaultChecked,
  onChange,
  isRounded,
  toggleColor,
  ...props
}) => (
  <Controller
    name={name}
    control={control}
    render={({ field }) => (
      <div
        className={cn("custom-input-checkbox-v2", className, {
          "custom-input-checkbox-v2--rounded-checkbox": isRounded,
          "custom-input-checkbox-v2--toggle-color": toggleColor,
        })}
      >
        <input type="checkbox" id={name} {...field} {...props} />
        {label && (
          <label htmlFor={name}>
            {isRequired && <span>*</span>}
            {label}
          </label>
        )}
      </div>
    )}
  />
);

export default InputCheckbox;
