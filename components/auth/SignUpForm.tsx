import Link from 'next/link';
import { Mail, Lock, User, ArrowRight, FileText, Check } from 'lucide-react';
import SocialAuth from './SocialAuth';
import FormField from './FormFields';
import Form from 'next/form';

const SignUpForm = () => {
  const handleSignUp = async (formData: FormData) => {
    'use server';
    // Handle sign up logic here
    console.log({
      name: formData.get('name'),
      email: formData.get('email'),
      password: formData.get('password'),
      confirmPassword: formData.get('confirmPassword'),
      terms: formData.get('terms'),
    });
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
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Create Account</h2>
            <p className="text-gray-600 dark:text-gray-400">Start your professional journey with us</p>
          </div>

          <Form action={handleSignUp} className="space-y-6">
            <div className="space-y-4">
              <FormField
                label="Full Name"
                type="text"
                name="name"
                placeholder="John Doe"
                icon={User}
              />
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
              <FormField
                label="Confirm Password"
                type="password"
                name="confirmPassword"
                placeholder="••••••••"
                icon={Lock}
              />

              {/* Terms and Conditions */}
              <div className="flex items-start">
                <div className="flex items-center h-5">
                  <input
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
                    and{' '}
                    <Link href="/privacy" className="text-primary hover:text-primary/80 hover:underline">
                      Privacy Policy
                    </Link>
                  </label>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <button
                type="submit"
                className="relative w-full inline-flex items-center justify-center px-4 py-3 bg-primary hover:bg-primary/90 text-white rounded-xl transition-all duration-300 group overflow-hidden"
              >
                <span className="relative z-10 flex items-center">
                  <span>Create Account</span>
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
                <div className="absolute inset-0 -translate-y-full group-hover:translate-y-0 bg-gradient-to-b from-primary-dark to-primary transition-transform duration-300"></div>
              </button>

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
                Already have an account?{' '}
                <Link
                  href="/signin"
                  className="font-medium text-primary hover:text-primary/80 transition-colors duration-300 hover:underline"
                >
                  Sign in
                </Link>
              </p>
            </div>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default SignUpForm;
