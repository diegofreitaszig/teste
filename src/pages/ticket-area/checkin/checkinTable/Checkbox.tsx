import React, { useEffect, useRef } from "react";
import { CHECKBOX_STATES } from ".";

const Checkbox = ({ value, onChange }) => {
  const checkboxRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (value === CHECKBOX_STATES.Checked) {
      checkboxRef.current.checked = true;
      checkboxRef.current.indeterminate = false;
    } else if (value === CHECKBOX_STATES.Empty) {
      checkboxRef.current.checked = false;
      checkboxRef.current.indeterminate = false;
    } else if (value === CHECKBOX_STATES.Indeterminate) {
      checkboxRef.current.checked = false;
      checkboxRef.current.indeterminate = true;
    }
  }, [value]);

  return (
    <div className="checkbox-wrapper">
      <input
        className="checkin-checkbox"
        ref={checkboxRef}
        type="checkbox"
        onChange={onChange}
      />
    </div>
  );
};

export default Checkbox;
