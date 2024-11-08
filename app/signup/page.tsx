import React from 'react'
import AuthHero from '@/components/auth/AuthHero';
import SignUpForm from '@/components/auth/SignUpForm';

export const metadata = {
  title: 'Sign up | PRIME CV',
  description: 'Sign up to PRIME CV',
} 

const SignUpPage = () => {
  return (
    
    <main className="min-h-screen flex">
      <AuthHero />
      <SignUpForm />
    </main>

  );
}

export default SignUpPage;