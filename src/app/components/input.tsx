'use client'

import React, { useState } from 'react';
import { UseFormRegister, FieldError } from 'react-hook-form';
import InputMask from 'react-input-mask';

interface AnimatedInputProps {
  label: string;
  name: string;
  register: UseFormRegister<any>;
  isFilled: boolean;
  error?: FieldError | null;
  isValid?: boolean;
  mask?: string;
}

export const AnimatedInput: React.FC<AnimatedInputProps> = ({
  label,
  name,
  register,
  error,
  isValid,
  isFilled,
  mask = "",
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [value, setValue] = useState("");

  const inputStyle = `
    form-input
    w-full
    border-b-[1px]
    px-2 py-2
    bg-transparent
    text-primary
    focus:outline-none
    transition-all
    ${error ? 'border-red-500' : isFilled && isValid ? 'border-green-500' : 'border-cyan-500'}
  `;

  const labelBaseStyle = `
    absolute left-2 transition-all duration-200 ease-out pointer-events-none text-primary text-sm
  `;

  const labelStyle = `
    ${labelBaseStyle}
    ${isFocused || error || isFilled ? 'text-xs -top-3.5 scale-85' : 'top-1/2 transform -translate-y-1/2 scale-100'}
  `;

  const { onChange, onBlur, name: fieldName, ref } = register(name);

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);
    onChange(event);
  };

  return (
    <div className="relative w-full mb-4">
      <InputMask
        mask={mask}
        onChange={handleInputChange}
        onBlur={(e) => {
          onBlur(e);
          setIsFocused(false);
        }}
        onFocus={() => setIsFocused(true)}
        name={fieldName}
        id={name}
        className={inputStyle}
        ref={ref}
        value={value}
        {...props}
      />
      <label
        htmlFor={name}
        className={labelStyle}
      >
        {label}
      </label>
      {error && <p className="text-red-500 text-xs mt-1">{error.message}</p>}
    </div>
  );
};
