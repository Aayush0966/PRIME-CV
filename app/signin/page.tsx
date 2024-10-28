import AuthHero from '@/components/auth/AuthHero';
import SignInForm from '@/components/auth/SignInForm';

const SignInPage = () => {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      <AuthHero />
      <SignInForm />
    </div>
  );
};

export default SignInPage;
