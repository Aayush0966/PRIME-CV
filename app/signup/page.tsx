import React from 'react'
import AuthHero from '@/components/auth/AuthHero';
import SignUpForm from '@/components/auth/SignUpForm';
import { redirect } from 'next/navigation';
import { auth } from '@/auth';

export default async function SignUpPage() {
  const session = await auth();
  return (
    <>
    {
      session && session?.user ?
       redirect('/dashboard')
       :
        <main className="min-h-screen flex">
          <AuthHero />
      <SignUpForm />
        </main>
      }
    </>
  );
}
