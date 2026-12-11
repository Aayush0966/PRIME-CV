import MobileLogo from '../ui/MobileLogo';
import SignInFormContent from './SignInFormContent';

const SignInForm = () => {
  return (
    <div className="flex flex-1 items-center justify-center bg-background p-6 sm:p-10">
      <div className="w-full max-w-md space-y-8">
        <MobileLogo />
        <div className="space-y-2">
          <h1 className="font-display text-3xl font-semibold tracking-tight">Sign in</h1>
          <p className="text-muted-foreground">Optional. Sign in to sync your CV across devices.</p>
        </div>
        <SignInFormContent />
      </div>
    </div>
  );
};

export default SignInForm;
