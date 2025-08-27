import React from "react";
import { useTranslation } from "react-i18next";

import "./styles.css";

interface Props
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> {
  items: {
    value: string;
    label: string;
  }[];
  onChange: (val: string) => void;
  selected?: string;
}

const ButtonGroup = ({ items, onChange, selected = "", ...props }: Props) => {
  const { t } = useTranslation();
  return (
    <div className="d-flex align-items-center button-group-gap-2">
      {items.map((item) => (
        <button
          key={item.value}
          onClick={() => onChange(item.value)}
          type="button"
          className={`button-group-item ${
            item.value === selected ? "active" : ""
          }`}
          {...props}
        >
          {t(item.label)}
        </button>
      ))}
    </div>
  );
};

export default ButtonGroup;
