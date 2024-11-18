import ResetBox from '@/components/forgot-password/ResetBox'
import AuthHero from '@/components/ui/AuthHero'

export default function ForgotPasswordPage() {
  return (
    <main className="min-h-screen flex ">
      {/* Left side - Reset form */}
        <ResetBox />
      {/* Right side - Hero section */}
        <AuthHero />
    </main>
  )
}