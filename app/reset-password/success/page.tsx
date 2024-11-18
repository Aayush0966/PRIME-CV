import { Metadata } from "next"
import { Card, CardHeader, CardContent } from '@/components/ui/card'
import { Check } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = {
  title: "Password Reset Success",
}

export default function ResetPasswordSuccess() {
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
          <div className="mx-auto rounded-full bg-green-100 dark:bg-green-900/20 p-3 w-14 h-14 flex items-center justify-center mb-4">
            <Check className="h-7 w-7 text-green-600 dark:text-green-400" />
          </div>
          <h2 className="text-2xl font-bold text-center text-secondary dark:text-white font-poppins">
            Password Reset Successful
          </h2>
          <p className="text-sm text-center text-secondaryText dark:text-gray-400 font-roboto">
            Your password has been successfully reset. You can now sign in with your new password.
          </p>
        </CardHeader>

        <CardContent className="flex justify-center">
          <Link href="/signin">
            <Button className="bg-primary hover:bg-primary/90 dark:bg-primary dark:hover:bg-primary/90 text-white font-medium py-2 px-8 transition-all duration-200 font-poppins">
              Sign In
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}
