import React, { Fragment } from "react";
import Select from "react-select";
import { Props as SelectProps } from "react-select/dist/declarations/src/Select";

import { switchStyles, v2SwitchStyles } from "./styles";

import "./styles.css";

interface Props extends Partial<SelectProps<any, any, any>> {
  label?: string;
  v2?: boolean;
}

export default function NewSelect({ label, v2 = false, ...props }: Props) {
  return (
    <Fragment>
      {label && <label className="label-text">{label}</label>}
      <Select
        {...props}
        styles={v2 ? v2SwitchStyles(props.isDisabled) : switchStyles}
      />
    </Fragment>
  );
}
