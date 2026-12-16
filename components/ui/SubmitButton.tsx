'use client';

import { useFormStatus } from 'react-dom';
import { Loader2 } from 'lucide-react';

interface SubmitButtonProps {
  text: string;
  pendingText: string;
  icon?: boolean;
  disabled?: boolean;
  message?: string;
}

const SubmitButton = ({
  text,
  pendingText,
  icon: Icon,
  disabled = false,
}: SubmitButtonProps) => {
  const { pending } = useFormStatus();
  const isDisabled = pending || disabled;

  return (
    <button
      type="submit"
      disabled={isDisabled}
      className={`
        relative w-full flex items-center justify-center
        px-4 py-3 text-sm font-semibold text-primary-foreground
        prime-action bg-primary hover:bg-primary/90 
        rounded-full transition-all duration-300
        disabled:opacity-50 disabled:cursor-not-allowed
        focus:outline-hidden focus:ring-2 focus:ring-offset-2 focus:ring-primary
        dark:focus:ring-offset-gray-800
      `}
    >
      <span className="flex items-center gap-2">
        {Icon && (
          <Loader2
            className={`w-4 h-4 ${pending ? 'animate-spin' : ''}`}
            aria-hidden="true"
          />
        )}
        {pending ? pendingText : text}
      </span>
    </button>
  );
};

export default SubmitButton;