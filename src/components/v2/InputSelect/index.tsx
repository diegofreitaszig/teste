import React from "react";
import cn from "classnames";
import Select from "react-select";
import { Controller } from "react-hook-form";

import "./styles.css";

interface Props {
  options: { value: string; label: string }[];
  name: string;
  control: any;
  label?: string;
  isRequired?: boolean;
  className?: string;
  placeholder?: string;
  isDisabled?: boolean;
  error?: string;
  onChange?: (option: { value: string; label: string }) => void;
  helpTooltip?: string;
}

const InputSelect = ({
  control,
  name,
  isRequired,
  label,
  className,
  options,
  error,
  placeholder,
  isDisabled = false,
  onChange,
  helpTooltip,
}: Props) => {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <div
          className={cn("custom-input-select-v2", className, {
            "custom-input-select-v2-disabled": isDisabled,
          })}
        >
          {label && (
            <label htmlFor={name}>
              {isRequired && <span>*</span>}
              {label}
            </label>
          )}
          {helpTooltip && isDisabled && (
            <span className="custom-input-help-tooltip">{helpTooltip}</span>
          )}
          <Select
            isDisabled={isDisabled}
            options={options}
            placeholder={placeholder}
            styles={{
              control: (base, state) => ({
                width: "100%",
                border: isDisabled
                  ? "1px solid  #767380"
                  : error
                  ? "1px solid  #f53c5a"
                  : state.isFocused
                  ? "1px solid  #0050C3"
                  : "1px solid #D3D2D9",
                borderRadius: "8px",
                display: "flex",
                position: "relative",
                backgroundColor: isDisabled ? "#eae9ed" : "transparent",
              }),
              indicatorSeparator: () => ({}),
              menu: () => ({
                margin: "0",
                cursor: "pointer",
                border: "1px solid #D3D2D9",
                borderRadius: "8px",
                boxShadow: "0px 4px 16px 0px rgba(0, 0, 0, 0.08)",
                width: "100%",
                zIndex: 1,
                position: "absolute",
                backgroundColor: "#fff",
              }),
              menuList: () => ({
                padding: "0",
                color: "#171719",
                fontFamily: "Lato",
                fontSize: "14px",
                fontStyle: "normal",
                fontWeight: 700,
                lineHeight: "150%",
                cursor: "pointer",
                width: "100%",
                backgroundColor: "#fff",
              }),
            }}
            {...field}
            onChange={(value) => {
              field.onChange(value);
              if (onChange) {
                onChange(value);
              }
            }}
          />
          {error && (
            <span className="custom-input-message">Selecione o valor</span>
          )}
        </div>
      )}
    />
  );
};

export default InputSelect;
