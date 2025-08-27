import React from "react";
export const InputFieldWrapper = ({
  renderLeft,
  register,
  placeholder,
  name,
  label,
}) => {
  return (
    <div className="form-group col-md-6">
      <label className="form-label">{label}</label>
      <div>
        {renderLeft && renderLeft}
        <input
          className="form-control inputs"
          placeholder={placeholder}
          {...register(name)}
        />
      </div>
    </div>
  );
};
