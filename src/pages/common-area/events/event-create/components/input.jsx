import React from "react";
import { Controller } from "react-hook-form";
import { ErrorTransalation } from "../../../../../components/error-transalation";

/**
 * BaseEventInput component renders an input field with validation error handling.
 *
 * @param {Object} props - The properties object.
 * @param {Function} props.register - The register function from react-hook-form for input registration.
 * @param {string} props.name - The name of the input field.
 * @param {React.InputHTMLAttributes<HTMLInputElement>} [props.inputProps] - Additional properties to be spread onto the input element.
 * @param {Object} props.error - The error object for validation error messages.
 * @returns {JSX.Element} The rendered input field with error handling.
 */
export const BaseEventInput = ({
  register,
  name,
  inputProps,
  error,
  placeholder,
}) => {
  return (
    <div className="input-group">
      {register && (
        <input
          className={`form-control inputs ${error && "is-invalid"}`}
          placeholder={placeholder}
          {...inputProps}
          {...register(name)}
        />
      )}
      {!!error && (
        <small className="text-danger">
          <ErrorTransalation error={error} />
        </small>
      )}
    </div>
  );
};

/**
 * EventCreateInput component renders an input field with optional error handling and control.
 *
 * @param {Object} props - The properties object.
 * @param {Object} [props.error] - The error object for validation.
 * @param {Function} [props.register] - The register function from react-hook-form.
 * @param {string} props.name - The name of the input field.
 * @param {string} props.label - The label for the input field.
 * @param {string} props.placeholder - The placeholder text for the input field.
 * @param {Object} [props.control] - The control object from react-hook-form.
 * @param {Function} [props.onChange] - The onChange event handler.
 * @param {string} [props.value] - The value of the input field.
 * @param {React.InputHTMLAttributes<HTMLInputElement>} [props.inputProps] - Additional HTML attributes for the input element.
 * @throws {Error} Throws an error if neither control nor register prop is provided.
 * @returns {JSX.Element} The rendered input field component.
 */
export const EventCreateInput = ({
  error,
  register,
  name,
  label,
  placeholder,
  control,
  onChange,
  value,
  inputProps,
}) => {
  if (!control && !register) {
    throw new ErrorTransalation("Either control or register prop is required");
  }
  return (
    <div>
      <label className="form-label">{label}</label>
      {control && (
        <Controller
          control={control}
          name={name}
          render={({ field }) => (
            <input
              className={`form-control inputs ${error && "is-invalid"}`}
              placeholder={placeholder}
              {...field}
              {...inputProps}
              onChange={(e) => {
                field.onChange(e);
                if (onChange) {
                  onChange(e);
                }
              }}
              value={value}
            />
          )}
        />
      )}
      {register && (
        <input
          className={`form-control inputs ${error && "is-invalid"}`}
          placeholder={placeholder}
          {...inputProps}
          {...register(name)}
        />
      )}
      {!!error && (
        <small className="text-danger">
          <ErrorTransalation error={error} />
        </small>
      )}
    </div>
  );
};
