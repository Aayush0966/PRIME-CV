import AuthHero from '@/components/auth/AuthHero';
import SignInForm from '@/components/auth/SignInForm';
import { redirect } from 'next/navigation';
import { auth } from '@/auth';

const SignInPage = async () => {
  const session = await auth();
  return (
    <>
    {
      session && session?.user ?
       redirect('/dashboard')
       :
        <div className="min-h-screen flex flex-col lg:flex-row">
      <AuthHero />
      <SignInForm />
        </div>
      }
    </>

  );
};

export default SignInPage;
