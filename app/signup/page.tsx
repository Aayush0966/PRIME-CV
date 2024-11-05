import React from 'react'
import AuthHero from '@/components/auth/AuthHero';
import SignUpForm from '@/components/auth/SignUpForm';

export default function SignUpPage() {
  return (
    
    <main className="min-h-screen flex">
      <AuthHero />
      <SignUpForm />
    </main>

  );
}
