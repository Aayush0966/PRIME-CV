import React from 'react';
import { LucideIcon } from 'lucide-react';

interface FormFieldProps {
  label: string;
  type: string;
  name: string;
  placeholder: string;
  icon: React.ElementType;
  required: boolean;
}

const FormField = ({
  label,
  type,
  name,
  placeholder,
  icon: Icon,
  required
}: FormFieldProps) => {
  return (
    <div className="group">
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
        {label}
      </label>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Icon className="h-5 w-5 text-gray-400 group-hover:text-primary transition-colors duration-300" />
        </div>
        <input
          type={type}
          name={name}
          className="block w-full pl-10 pr-4 py-3 border-2 border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 focus:ring-4 focus:ring-primary/20 focus:border-primary dark:focus:border-primary transition-all duration-300"
          placeholder={placeholder}
          required={required}
        />
      </div>
    </div>
  );
};

FormField.displayName = 'FormField';

export default FormField;
