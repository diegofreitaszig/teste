import React, { useState } from "react";
import cn from "classnames";
import { Controller } from "react-hook-form";
import Input from "../Input";

import ArrowDown from "assets/icons/selectArrow.svg?react";
import useHandleOutsideClick from "hooks/useHandleOutsideClick";
import { capitalizeFirstWord } from "utils/str-format";

import "./styles.css";

interface Props {
  control: any;
  selectName: string;
  inputName: string;
  selectOptions: { value: string; label: string }[];
  label?: string;
  isRequired?: boolean;
  className?: string;
  inputPlaceholder?: string;
  selectError?: string;
  inputError?: string;
  type?: "text" | "number";
  setValue: (name: string, value: string, options?: any) => void;
}

const InputWithSelect = ({
  control,
  selectName,
  inputName,
  selectOptions,
  label,
  isRequired,
  className,
  inputPlaceholder,
  selectError,
  inputError,
  type = "text",
  setValue,
}: Props) => {
  const [isOpen, setIsOpen] = useState(false);

  const selectRef = useHandleOutsideClick(() => setIsOpen(false));

  return (
    <div
      className={cn("custom-input-with-select", className, {
        "custom-input-with-select--error": selectError || inputError,
      })}
    >
      {label && (
        <label>
          {isRequired && <span>*</span>}
          {label}
        </label>
      )}
      <div
        className={cn("custom-input-with-select__container", {
          "custom-input-with-select__container--error":
            selectError || inputError,
        })}
      >
        <div className="custom-input-with-select__select">
          <Controller
            name={selectName}
            control={control}
            render={({ field }) => (
              <div
                id={selectName}
                className="custom-input-with-select__select-container"
                ref={selectRef}
              >
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    setIsOpen((open) => !open);
                  }}
                  type="button"
                  className="custom-input-with-select__select-button"
                >
                  {field.value}
                  <ArrowDown
                    className={cn({
                      "custom-input-with-select__arrow-up": isOpen,
                    })}
                  />
                </button>

                {isOpen && (
                  <div className="custom-input-with-select__option-container">
                    {selectOptions.map((option) => (
                      <button
                        type="button"
                        className="custom-input-with-select__option"
                        key={option.value}
                        value={option.value}
                        onClick={(e) => {
                          e.preventDefault();
                          field.onChange(option.value);
                          setValue(selectName, option.value, { isDirty: true });
                          setIsOpen(false);
                        }}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          />
        </div>
        <div className="custom-input-with-select__input">
          <Input
            control={control}
            name={inputName}
            placeholder={inputPlaceholder}
            type={type}
          />
        </div>
      </div>
      {(selectError || inputError) && (
        <span className="custom-input-message">
          {capitalizeFirstWord(selectError || inputError)}
        </span>
      )}
    </div>
  );
};

export default InputWithSelect;
