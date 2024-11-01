'use client';
import { useFormStatus } from 'react-dom';
import { ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { useEffect } from 'react';

const SubmitButton = ({ text, pendingText, message }: { text: string, pendingText: string, message?: string }) => {
    const { pending } = useFormStatus();

    const showToast = (message: string) => {
      toast.success(message);
    }

    useEffect(() => {
      if (message) {
        showToast(message); 
      }
    }, [message, pending]);

    return (
      <button
        type="submit"
        disabled={pending}
        className="relative w-full inline-flex items-center justify-center px-4 py-3 bg-primary hover:bg-primary/90 text-white rounded-xl transition-all duration-300 group overflow-hidden disabled:opacity-70"
      >
        <span className="relative z-10 flex items-center">
          {pending ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              {pendingText}
            </>
          ) : (
            <>
              <span>{text}</span>
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
            </>
          )}
        </span>
        <div className="absolute inset-0 -translate-y-full group-hover:translate-y-0 bg-gradient-to-b from-primary-dark to-primary transition-transform duration-300"></div>
      </button>
    );
  }
  
export default SubmitButton;