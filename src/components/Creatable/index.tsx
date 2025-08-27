import React from "react";
import CreatableSelect, { CreatableProps } from "react-select/creatable";
import { ErrorTransalation } from "../error-transalation";
import { GroupBase, OptionsOrGroups } from "react-select";

interface CreatableSelectProps<
  Option,
  IsMulti extends boolean,
  Group extends GroupBase<Option>
> extends CreatableProps<Option, IsMulti, Group> {
  error?: string;
  cacheOptions?: boolean;
  loadOptions?: (
    inputValue: string,
    callback: (options: OptionsOrGroups<Option, Group>) => void
  ) => Promise<OptionsOrGroups<Option, Group>> | void;
  defaultOptions?: OptionsOrGroups<Option, Group> | boolean;
  errorClassName?: string;
}

export const Creatable = <
  Option,
  IsMulti extends boolean,
  Group extends GroupBase<Option>
>(
  props: CreatableSelectProps<Option, IsMulti, Group>
) => {
  const { styles, components, ...rest } = props;
  const {
    control,
    placeholder,
    option,
    singleValue,
    dropdownIndicator,
    ...restStyles
  } = styles || {};

  return (
    <div className="position-relative">
      <CreatableSelect
        {...rest}
        styles={{
          control: (provided, state) => ({
            ...provided,
            cursor: "pointer",
            boxShadow: "none",
            width: "100%",
            padding: "0.1rem",
            borderRadius: "0.375rem",
            height: "2.5rem",
            ...(control ? control(provided, state) : {}),
            borderColor: !!props.error ? "red" : "#dacfce",
          }),
          placeholder: (provided, state) => ({
            ...provided,
            color: "#b1cce6",
            ...(placeholder ? placeholder(provided, state) : {}),
          }),
          option: (provided, state) => ({
            ...provided,
            color: !state.isSelected ? "#6e84a3" : "white",
            cursor: "pointer",
            ...(option ? option(provided, state) : {}),
          }),
          singleValue: (provided, state) => ({
            ...provided,
            color: "#22344C",
            ...(singleValue ? singleValue(provided, state) : {}),
          }),
          dropdownIndicator: (provided, state) => ({
            ...provided,
            color: "#dacfce",
            ...(dropdownIndicator ? dropdownIndicator(provided, state) : {}),
          }),
          ...restStyles,
        }}
      />
      {props.error && (
        <small
          className={`text-danger ${props.errorClassName} position-absolute`}
        >
          <ErrorTransalation error={props.error} />
        </small>
      )}
    </div>
  );
};
