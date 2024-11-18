import { Card, CardHeader, CardContent } from '@/components/ui/card'
import { Mail } from 'lucide-react'

export default function Page() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background dark:bg-darkBackground">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -inset-[10px] opacity-50 filter blur-3xl">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rotate-12 bg-primary/30 dark:bg-primary/20 rounded-full animate-blob"></div>
          <div className="absolute top-1/3 right-1/3 w-72 h-72 bg-lightAccent/20 dark:bg-lightAccent/10 rounded-full animate-blob animation-delay-2000"></div>
        </div>
      </div>

      <Card className="w-full max-w-md relative backdrop-blur-sm bg-white/80 dark:bg-darkBackground/80 shadow-xl border-0 mx-4">
        <CardHeader className="space-y-1">
          <div className="mx-auto rounded-full bg-primary/10 dark:bg-primary/20 p-3 w-14 h-14 flex items-center justify-center mb-4">
            <Mail className="h-7 w-7 text-primary dark:text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-center text-secondary dark:text-white font-poppins">
            Check Your Email
          </h2>
          <p className="text-sm text-center text-secondaryText dark:text-gray-400 font-roboto">
            We've sent you a password reset link. Please check your email and follow the instructions to reset your password.
          </p>
        </CardHeader>

        <CardContent>
          <p className="text-sm text-center text-secondaryText dark:text-gray-400 mt-4 font-roboto">
            If you don't see the email in your inbox, please check your spam folder.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}