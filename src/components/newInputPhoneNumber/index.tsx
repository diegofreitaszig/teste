import React, { useState } from 'react';
import PhoneInput, { CountryData } from 'react-phone-input-2';
import cn from "classnames";
import './style.css';

import 'react-phone-input-2/lib/style.css';

export interface IInputMobileProps {
  name: string;
  label: string;
  className?: string;
  error?: string | undefined;
  initialValue?: string;
  value?: string;
  onChange?: (value: string) => void;
  placeholder: string;
}

export function NewInputPhoneNumber({
  name,
  label,
  error = undefined,
  initialValue = undefined,
  value,
  onChange,
  className,
  placeholder,
}: IInputMobileProps) {
  const isError = !!error;
  const [initialValueState, setInitialValue] = useState<string | undefined>(initialValue);
  const [flagHasChanged, setFlagHasChanged] = useState<boolean>(false);
  const [originalCountry, setOriginalCountry] = useState<string | undefined>(undefined);
  const phoneRegex = /^(55|61|234|852|853|353|91|254|356|230|64|92|63|250|65|232|255|256|44|27|1|260|263|351)/;

  if (value && !initialValueState) {
    setInitialValue(value);
  }

  if (value && !originalCountry) {
    const match = phoneRegex.exec(value);
    if (match) {
      setOriginalCountry(match[0]);
    }
  }

  return (
    <div className={cn('flex flex-col gap-1', className)}>
      {label && (
        <label htmlFor={name} className="phone-input-label">
          {label}
        </label>
      )}
      <div className="phone-input-container">
        <PhoneInput
          value={value}
          country="br"
          onlyCountries={[
            'br',
            'au',
            'gb',
            'gg',
            'gh',
            'hk',
            'mo',
            'ie',
            'in',
            'ke',
            'mt',
            'mu',
            'ng',
            'nz',
            'pk',
            'ph',
            'rw',
            'sg',
            'sl',
            'tz',
            'ug',
            'us',
            'za',
            'zm',
            'zw',
            'pt',
          ]}
          containerClass="phone-input-container"
          autoFormat
          placeholder={placeholder}
          searchClass="hover:bg-transparent focus:bg-transparent"
          buttonClass={cn({ 'border-error-500': isError })}
          buttonStyle={{
            backgroundColor: 'transparent',
            borderRadius: '8px 0 0 8px',
            border: 'none',
          }}
          inputProps={{
            name,
            id: "form-control-phone",
            className: cn('form-control', { error: isError }),
          }}
          onChange={(phone: string, country: CountryData) => {
            if (country.dialCode === originalCountry) {
              if (flagHasChanged && initialValue) {
                if (initialValueState !== initialValue) {
                  onChange?.(initialValue);
                }
              } else {
                onChange?.(phone);
              }
              setFlagHasChanged(false);
            } else {
              setFlagHasChanged(true);
              onChange?.(phone);
            }
          }}
        />
      </div>
      {error && <span className="phone-input-error">{error}</span>}
    </div>
  );
}
