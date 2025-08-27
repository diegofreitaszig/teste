import React from "react";
import { Controller } from "react-hook-form";
import Select, { ActionMeta, components } from "react-select";

import { capitalizeFirstWord } from "utils/str-format";

import "./styles.css";

type Value = number | string;
type SelectType = { value: Value; label: string };
interface Props {
  options: SelectType[];
  control: any;
  label?: string;
  name: string;
  error?: string;
  isRequired?: boolean;
  placeholder?: string;
  onChange?: (value: SelectType[], actionMeta?: ActionMeta<SelectType>) => void;
  icon?: React.ReactNode;
}

const MultiSelect = ({
  options,
  name,
  label,
  control,
  error,
  placeholder = "",
  isRequired = false,
  onChange,
  icon,
}: Props) => {
  const Option = (props: any) => (
    <components.Option className="multi-select-container__option" {...props}>
      <input type="checkbox" checked={props.isSelected} onChange={() => null} />
      <label>{props.label}</label>
    </components.Option>
  );

  const MultiValue = (props: {
    getValue: () => any;
    index: number;
    innerProps: React.JSX.IntrinsicAttributes &
      React.ClassAttributes<HTMLDivElement> &
      React.HTMLAttributes<HTMLDivElement>;
  }) => {
    const selectedValues = props.getValue();

    if (props.index > 0) return null;

    return (
      <div className="multi-value-container" {...props.innerProps}>
        {selectedValues.slice(0, 3).map((optionSelected: { label: string }) => (
          <div className="multi-value-tag">{optionSelected.label}</div>
        ))}
        {selectedValues.length > 3 && (
          <div className="multi-value-tag multi-value-tag-extra">
            +{selectedValues.length - 3}
          </div>
        )}
      </div>
    );
  };

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <div className="multi-select-container">
          {label ? (
            <div className="multi-select-label">
              {isRequired && <span>*</span>}
              {label}
            </div>
          ) : null}
          {icon && <div className="multi-select-v2-icon">{icon}</div>}
          <Select
            placeholder={placeholder}
            closeMenuOnSelect={false}
            hideSelectedOptions={false}
            components={{
              MultiValue,
              Option,
            }}
            className="custom-multi-select"
            styles={{
              control: (base, state) => ({
                width: "100%",
                border: error
                  ? "1px solid  #f53c5a"
                  : state.isFocused
                  ? "1px solid  #0050C3"
                  : "1px solid #D3D2D9",
                borderRadius: "8px",
                cursor: "pointer",
                display: "flex",
                position: "relative",
                paddingLeft: icon ? "28px" : "0",
              }),
              multiValue: (base) => ({
                ...base,
                border: "1px solid #D3D2D9",
                borderRadius: "8px",
                alignItems: "center",
                backgroundColor: "#fff",
              }),
              multiValueLabel: (base) => ({
                ...base,
                color: "#171719",
                fontFamily: "Lato",
                fontSize: "12px",
                fontStyle: "normal",
                fontWeight: 400,
                lineHeight: "120%",
                textTransform: "uppercase",
                maxWidth: "80px",
              }),
              indicatorSeparator: () => ({}),
              multiValueRemove: (base) => ({
                ...base,
                backgroundColor: "transparent",
                height: "100%",
              }),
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
                maxHeight: "200px",
                overflowY: "auto",
              }),
            }}
            isMulti
            options={options}
            {...field}
            onChange={(value, actionMeta) => {
              field.onChange(value);
              if (onChange) {
                onChange(value as SelectType[], actionMeta);
              }
            }}
          />
          {error && (
            <span className="multi-select-error">
              {capitalizeFirstWord(error)}
            </span>
          )}
        </div>
      )}
    />
  );
};

export default MultiSelect;
