import AuthHero from '@/components/auth/AuthHero';
import SignInForm from '@/components/auth/SignInForm';

export const metadata = {
  title: 'Sign in | PRIME CV',
  description: 'Sign in to PRIME CV',
}

const SignInPage = () => {
  return (
  <div className="min-h-screen flex flex-col lg:flex-row">
      <AuthHero />
      <SignInForm />
    </div>

  );
};

export default SignInPage;
