import MobileLogo from '../ui/MobileLogo';
import SignInFormContent from './SignInFormContent';

const SignInForm = () => {
  return (
    <div className="flex-1 flex items-center justify-center p-8 bg-gray-50 dark:bg-gray-900">
      <div className="w-full max-w-md space-y-8">
        <MobileLogo />
        
        {/* Form Container */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 space-y-8 transform hover:scale-[1.01] transition-all duration-300">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Welcome Back</h2>
            <p className="text-gray-600 dark:text-gray-400">Continue building your professional future</p>
          </div>

          <SignInFormContent />
        </div>
      </div>
    </div>
  );
};

export default SignInForm;
