'use client';
import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import SocialAuth from './SocialAuth';
import FormField from './FormFields';
import SubmitButton from './SubmitButton';
import { FileText, Mail, User, Lock } from 'lucide-react';
import { toast } from 'sonner';

const SignUpForm = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSignUp = async (formData: FormData) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const formObject = Object.fromEntries(formData.entries());
      const requiredFields = ['name', 'email', 'password', 'confirmPassword'];
      const emptyFields = requiredFields.filter(field => !formObject[field]);
      
      if (emptyFields.length > 0) {
        throw new Error(`Please fill in the following fields: ${emptyFields.join(', ')}`);
      }
      
      // Basic validation
      if (formObject.password !== formObject.confirmPassword) {
        throw new Error('Passwords do not match');
      }
      
      if (!formObject.terms) {
        throw new Error('Please accept the Terms and Conditions');
      }

      const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/auth/signup`;
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formObject),
      });
  
      if (!res.ok) {
        const data = await res.json();
        setError(data.error || 'Signup failed. Please try again.');
        return;
      }

      toast.success('Account created successfully! Please check your email to verify your account.');
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center p-8 bg-gray-50 dark:bg-gray-900">
      <div className="w-full max-w-md space-y-8">
        <motion.div 
          className="lg:hidden text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center justify-center space-x-2 mb-4">
            <FileText className="w-8 h-8 text-primary" />
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">FutureResume</h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400">Building tomorrow&apos;s careers, today</p>
        </motion.div>

        <motion.div 
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 space-y-8"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <div className="space-y-2">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Create Account</h2>
            <motion.p 
              className="text-gray-600 dark:text-gray-400"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Start your professional journey with us
            </motion.p>
          </div>

          <motion.form 
            action={handleSignUp}
            className="space-y-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <AnimatePresence>
              {error && (
                <motion.div
                  className="p-3 text-sm text-red-500 bg-red-50 dark:bg-red-900/20 rounded-md"
                  role="alert"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-4">
              <div className="space-y-4">
                <FormField
                  label="Full Name"
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  icon={User}
                  required
                />
                <FormField
                  label="Email address"
                  type="email"
                  name="email"
                  placeholder="name@company.com"
                  icon={Mail}
                  required
                />
                <FormField
                  label="Password"
                  type="password"
                  name="password"
                  placeholder="••••••••"
                  icon={Lock}
                  required
                />
                <FormField
                  label="Confirm Password"
                  type="password"
                  name="confirmPassword"
                  placeholder="••••••••"
                  icon={Lock}
                  required
                />

                <div className="flex items-start">
                  <div className="flex items-center h-5">
                    <input
                      required
                      id="terms"
                      name="terms"
                      type="checkbox"
                      className="h-4 w-4 text-primary border-gray-300 rounded focus:ring-primary transition-colors duration-300"
                    />
                  </div>
                  <div className="ml-3">
                    <label htmlFor="terms" className="text-sm text-gray-600 dark:text-gray-400">
                      I agree to the{' '}
                      <Link href="/terms" className="text-primary hover:text-primary/80 hover:underline">
                        Terms and Conditions
                      </Link>{' '}
                     
                    </label>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <SubmitButton 
                text="Create Account" 
                pendingText="Creating Account..." 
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
                Already have an account?{' '}
                <Link
                  href="/signin"
                  className="font-medium text-primary hover:text-primary/80 transition-colors duration-300 hover:underline"
                >
                  Sign in
                </Link>
              </motion.p>
            </div>
          </motion.form>
        </motion.div>
      </div>
    </div>
  );
};

export default SignUpForm;
