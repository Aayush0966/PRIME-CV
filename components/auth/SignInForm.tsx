import MobileLogo from '../ui/MobileLogo';
import SignInFormContent from './SignInFormContent';

const SignInForm = () => {
  return (
    <div className="flex flex-1 items-center justify-center prime-ambient p-4 sm:p-10">
      <div className="prime-panel w-full max-w-md space-y-8 p-6 sm:p-9">
        <MobileLogo />
        <div className="space-y-2">
          <h1 className="text-4xl font-semibold tracking-tighter">Sign <em className="prime-accent">in</em></h1>
          <p className="text-muted-foreground">Optional. Sign in to sync your CV across devices.</p>
        </div>
        <SignInFormContent />
      </div>
    </div>
  );
};

export default SignInForm;
