'use client';

import { Mail, Lock } from 'lucide-react';
import Link from 'next/link';
import { authenticate } from '@/app/actions/authenticate';
import FormField from '../ui/FormFields';
import SubmitButton from '../ui/SubmitButton';
import SocialAuth from './SocialAuth';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { signInSchema } from '@/lib/validations/auth';
import { z } from 'zod';

const SignInFormContent = () => {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (formData: FormData) => {
    setIsLoading(true);
    setError(null);

    try {
      signInSchema.parse({
        email: formData.get('email') || '',
        password: formData.get('password') || '',
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        setError(error.errors[0].message || 'Invalid form data');
      } else {
        setError('An unexpected error occurred');
      }
      setIsLoading(false);
      return;
    }
    
    const result = await authenticate(formData);
    if (result.error) {
      setError(result.error);
      setIsLoading(false);
    } else if (result.success) {

      toast.success('Successfully signed in!');
      window.location.href = '/dashboard';
    }
  };

  return (
    <motion.form
      action={handleSubmit}
      className="space-y-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <AnimatePresence mode="wait">
        {error && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="p-3 text-sm text-red-500 bg-red-50 dark:bg-red-900/20 rounded-md"
            role="alert"
          >
            {error}
          </motion.div>
        )}
      </AnimatePresence>
      
      <div className="space-y-4">
        <FormField
          label="Email address"
          type="email"
          name="email"
          placeholder="name@company.com"
          icon={Mail}
          required={true}
          aria-describedby={error ? 'signin-error' : undefined}
        />
        <FormField
          label="Password"
          type="password"
          name="password"
          required={true}
          placeholder="••••••••"
          icon={Lock}
          aria-describedby={error ? 'signin-error' : undefined}
        />
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <input
            id="remember-me"
            name="remember-me"
            type="checkbox"
            className="h-4 w-4 text-primary border-gray-300 rounded focus:ring-primary transition-colors duration-300"
          />
          <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
            Remember me
          </label>
        </div>

        <Link
          href="/forgot-password"
          className="text-sm font-medium text-primary hover:text-primary/80 transition-colors duration-300 hover:underline"
        >
          Forgot password?
        </Link>
      </div>

      <div className="space-y-4">
        <SubmitButton 
          text="Sign In" 
          pendingText="Signing In..."
          icon={isLoading ? true : false}
          disabled={isLoading}
        />

        <motion.div
          className="relative"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200 dark:border-gray-700" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400">
              Or continue with
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <SocialAuth />
        </motion.div>

        <motion.p
          className="text-center text-sm text-gray-600 dark:text-gray-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          New to PRIME CV?{' '}
          <Link
            href="/signup"
            className="font-medium text-primary hover:text-primary/80 transition-colors duration-300 hover:underline"
          >
            Create an account
          </Link>
        </motion.p>
      </div>
    </motion.form>
  );
};

export default SignInFormContent; 