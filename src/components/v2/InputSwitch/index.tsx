import React from "react";
import { Control, UseFormWatch } from "react-hook-form";
import { Controller } from "react-hook-form";

import "./styles.css";

interface InputSwitchProps {
  name: string;
  label: string;
  control: Control<any>;
  onChange?: (value: boolean) => void;
  watch?: UseFormWatch<any>;
}

const InputSwitch: React.FC<InputSwitchProps> = ({
  control,
  name,
  label,
  onChange,
  watch,
}) => (
  <Controller
    name={name}
    control={control}
    render={({ field }) => (
      <div className="custom-switch-v2">
        <label className="switch" htmlFor={name}>
          <input
            id={name}
            type="checkbox"
            {...field}
            checked={(watch && watch(name)) || field.value}
            onChange={(e) => {
              field.onChange(e);
              if (onChange) {
                onChange(e.target.checked);
              }
            }}
          />
          <span className="slider round"></span>
        </label>
        <span className="custom-switch-label">{label}</span>
      </div>
    )}
  />
);

export default InputSwitch;
