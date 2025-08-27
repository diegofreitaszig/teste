import React from "react";
import { GroupHeader } from "../GroupHeader";

/**
 * NewCheckbox component renders a checkbox input with a label and description.
 *
 * @param {Object} props - The properties object.
 * @param {string} props.description - The description text for the checkbox group.
 * @param {string} props.label - The label text for the checkbox.
 * @param {function} props.onChange - The function to call when the checkbox value changes.
 * @param {string} props.value - The value of the checkbox input.
 * @param {string} props.name - The name attribute for the checkbox input.
 * @param {boolean} props.defaultChecked - The default checked state of the checkbox.
 * @param {React.InputHTMLAttributes<HTMLInputElement>} [props.inputProps] - Additional HTML attributes for the input element.
 *
 * @returns {JSX.Element} The rendered NewCheckbox component.
 */
export const NewCheckbox = ({
  description,
  label,
  onChange,
  value,
  name,
  defaultChecked,
  inputProps,
}) => {
  return (
    <div>
      <GroupHeader description={description} dclass="d d-txt" />
      <div className="form-check form-check-inline">
        <div className="form-check form-check-inline">
          <input
            className="form-check-input"
            type="checkbox"
            name={name}
            defaultChecked={defaultChecked}
            onChange={onChange}
            value={value}
            {...inputProps}
          />
          <label className="form-check-label" htmlFor="public">
            {label}
          </label>
        </div>
      </div>
    </div>
  );
};
