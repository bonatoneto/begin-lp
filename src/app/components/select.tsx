import React, { useState } from 'react';
import { UseFormRegister, FieldError } from 'react-hook-form';

interface AnimatedSelectProps {
  label: string;
  name: string;
  register: UseFormRegister<any>;
  error?: FieldError;
  isValid?: boolean;
  isFilled: boolean;
  options: { value: string; label: string; }[];
}

export const AnimatedSelect: React.FC<AnimatedSelectProps> = ({
  label,
  name,
  register,
  error,
  isValid,
  isFilled,
  options,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const inputStyle = `
    form-select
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
    ${error ? 'text-red-500' : ''}
  `;

  return (
    <div className="relative w-full mb-4">
      <select
        id={name}
        {...register(name)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className={inputStyle}
        defaultValue=""
        {...props}
      >
        <option value="" className="bg-transparent" disabled hidden></option>
        {options.map(option => (
          <option key={option.value} value={option.value} className="text-primary bg-transparent">{option.label}</option>
        ))}
      </select>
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
