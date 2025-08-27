import React from "react";
import { ErrorTransalation } from "pages/common-area/events/event-create/components/input";
import AsyncSelect from "react-select/async";

const indicatorSeparatorStyle = {
  alignSelf: "stretch",
  backgroundColor: "#dacfce",
  marginBottom: 8,
  marginTop: 8,
  width: 1,
};

const IndicatorSeparator = ({ innerProps }) => {
  return <span style={indicatorSeparatorStyle} {...innerProps} />;
};

/**
 * Import the type definition for React-Select's props.
 * @typedef {import("react-select").Props} ReactSelectProps
 */

/**
 * Define custom props to extend ReactSelect's props.
 * @typedef {ReactSelectProps & {
 * error?: string
 * cacheOptions: boolean
 * loadOptions?: (inputValue: string, callback: (options: OptionsOrGroups<Option, Group>) => void) => Promise<OptionsOrGroups<Option, Group>> | void;
 * defaultOptions?: OptionsOrGroups<Option, Group> | boolean;
 * }} CustomSelectProps
 */

/**
 * A custom Select component that extends ReactSelect's props and adds custom props.
 *
 * @param {CustomSelectProps} props - The props for the Select component.
 * @param {string} [props.customProp] - A custom prop for additional functionality.
 * @param {number} [props.anotherCustomProp] - Another custom prop for demonstration.
 * @returns {JSX.Element} A custom Select component.
 *
 * @see https://react-select.com/props for a full list of ReactSelect props.
 */
export const SelectAsync = (props) => {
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
    <>
      <AsyncSelect
        {...rest}
        styles={{
          control: (provided) => ({
            ...provided,
            cursor: "pointer",
            boxShadow: "none",
            width: "100%",
            padding: "0.1rem",
            borderColor: props.error ? "red" : "#dacfce",
            borderRadius: "0.375rem",
            height: "2.5rem",
            ...(control ? control() : {}),
          }),
          placeholder: (provided) => ({
            ...provided,
            color: "#b1cce6",
            ...(placeholder ? placeholder() : {}),
          }),
          option: (provided, state) => ({
            ...provided,
            color: !state.isSelected ? "#6e84a3" : "white",
            cursor: "pointer",
            ...(option ? option() : {}),
          }),
          singleValue: (provided) => ({
            ...provided,
            color: "#6e84a3",
            ...(singleValue ? singleValue() : {}),
          }),
          dropdownIndicator: (provided) => ({
            ...provided,
            color: "#dacfce",
            ...(dropdownIndicator ? dropdownIndicator() : {}),
          }),
          ...restStyles,
        }}
        components={{ IndicatorSeparator, ...(components || {}) }}
      />

      {props.error && (
        <small className="text-danger error-message">
          <ErrorTransalation error={props.error} />
        </small>
      )}
    </>
  );
};
