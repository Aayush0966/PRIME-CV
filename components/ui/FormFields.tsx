'use client';

import React, { useId, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

interface FormFieldProps {
  label: string;
  type: string;
  name: string;
  placeholder: string;
  icon: React.ElementType;
  required: boolean;
  showPasswordToggle?: boolean;
  autoComplete?: string;
  'aria-describedby'?: string;
}

const FormField = ({
  label,
  type,
  name,
  placeholder,
  icon: Icon,
  required,
  showPasswordToggle = false,
  autoComplete,
  'aria-describedby': describedBy,
}: FormFieldProps) => {
  const id = useId();
  const [showPassword, setShowPassword] = useState(false);
  const inputType = showPasswordToggle ? (showPassword ? 'text' : 'password') : type;

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-foreground">
        {label}
      </label>
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
          <Icon className="h-[18px] w-[18px] text-muted-foreground" aria-hidden />
        </div>
        <input
          id={id}
          type={inputType}
          name={name}
          autoComplete={autoComplete}
          aria-describedby={describedBy}
          className="block h-11 w-full rounded-lg border border-input bg-surface pl-11 pr-11 text-[15px] text-foreground shadow-xs transition-[border-color,box-shadow] duration-150 placeholder:text-muted-foreground/70 hover:border-foreground/30 focus-visible:border-ring focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring/30"
          placeholder={placeholder}
          required={required}
        />
        {showPasswordToggle && (
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-lg text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring/40"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            aria-pressed={showPassword}
          >
            {showPassword ? <EyeOff className="h-[18px] w-[18px]" aria-hidden /> : <Eye className="h-[18px] w-[18px]" aria-hidden />}
          </button>
        )}
      </div>
    </div>
  );
};

FormField.displayName = 'FormField';

export default FormField;
