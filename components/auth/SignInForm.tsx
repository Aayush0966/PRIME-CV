import Link from 'next/link';
import { Mail, Lock, ArrowRight, FileText } from 'lucide-react';
import SocialAuth from './SocialAuth';
import FormField from './FormFields';
import Form from 'next/form';
import SubmitButton from './SubmitButton';
import { signIn } from '@/auth';


const SignInForm = () => {

  const handleSignIn = async (formData: FormData) => {
    'use server';
    
    try {
      const result = await signIn('credentials', {
        ...Object.fromEntries(formData),
        redirect: false
      });
      
      if (result?.error) {
        throw new Error('Invalid credentials');
      }
    } catch (error) {
      throw new Error('Failed to sign in');
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center p-8 bg-gray-50 dark:bg-gray-900">
      <div className="w-full max-w-md space-y-8">
        {/* Mobile Logo */}
        <div className="lg:hidden text-center mb-8">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <FileText className="w-8 h-8 text-primary" />
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">FutureResume</h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400">Building tomorrow's careers, today</p>
        </div>

        {/* Form Container */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 space-y-8 transform hover:scale-[1.01] transition-all duration-300">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Welcome Back</h2>
            <p className="text-gray-600 dark:text-gray-400">Continue building your professional future</p>
          </div>

          <Form action={handleSignIn} className="space-y-6">
            <div className="space-y-4">
              <FormField
                label="Email address"
                type="email"
                name="email"
                placeholder="name@company.com"
                icon={Mail}
              />
              <FormField
                label="Password"
                type="password"
                name="password"
                placeholder="••••••••"
                icon={Lock}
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
              <SubmitButton text="Sign In" pendingText="Signing In..." />

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200 dark:border-gray-700" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400">
                    Or continue with
                  </span>
                </div>
              </div>

              <SocialAuth />

              <p className="text-center text-sm text-gray-600 dark:text-gray-400">
                New to FutureResume?{' '}
                <Link
                  href="/signup"
                  className="font-medium text-primary hover:text-primary/80 transition-colors duration-300 hover:underline"
                >
                  Create an account
                </Link>
              </p>
            </div>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default SignInForm;
