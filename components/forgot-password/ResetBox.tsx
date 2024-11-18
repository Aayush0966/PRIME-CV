import React from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Mail } from 'lucide-react'
import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui/card'
import { createResetToken } from '@/lib/dbConnect'
import { sendEmail } from '@/lib/utils/utils'
import { redirect } from 'next/navigation'

function ResetBox() {
  async function handleReset(formData: FormData) {
    'use server'
    
    const email = formData.get('email')
    const token = await createResetToken(email as string)
    const data = await sendEmail(email as string, token)
    if (data) {
      redirect('/forgot-password/success')
    }
  }

  return (
    <div className="min-h-screen w-full max-w-5xl flex items-center justify-center p-4 bg-background dark:bg-darkBackground font-sans">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -inset-[10px] opacity-50 filter blur-3xl">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rotate-12 bg-primary/30 dark:bg-primary/20 rounded-full animate-blob"></div>
          <div className="absolute top-1/3 right-1/3 w-72 h-72 bg-lightAccent/20 dark:bg-lightAccent/10 rounded-full animate-blob animation-delay-2000"></div>
        </div>
      </div>

      <Card className="w-full max-w-md relative backdrop-blur-lg bg-white/80 dark:bg-darkBackground/80 shadow-2xl border-0">
        <CardHeader className="space-y-1">
          <div className="mx-auto rounded-full bg-primary/10 dark:bg-primary/20 p-3 w-14 h-14 flex items-center justify-center mb-4">
            <Mail className="h-7 w-7 text-primary dark:text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-center text-secondary dark:text-white font-poppins">
            Reset your password
          </h2>
          <p className="text-sm text-center text-secondaryText dark:text-gray-400 font-roboto">
            Enter your email address and we'll send you a link to reset your password.
          </p>
        </CardHeader>
        
        <CardContent>
          <form action={handleReset} className="space-y-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-secondaryText dark:text-gray-500" />
              </div>
              <Input
                type="email"
                name="email"
                required
                className="pl-10 w-full bg-background dark:bg-darkBackground border-input hover:border-primary/50 focus:border-primary dark:focus:border-primary transition-colors duration-200 font-roboto"
                placeholder="name@example.com"
              />
            </div>
            
            <Button
              type="submit"
              className="w-full bg-primary hover:bg-primary/90 dark:bg-primary dark:hover:bg-primary/90 text-white font-medium py-2 px-4 transition-all duration-200 font-poppins"
            >
              Send reset link
            </Button>
          </form>
        </CardContent>

        <CardFooter className="justify-center">
          <a
            href="/login"
            className="text-sm text-primary hover:text-primary/80 dark:text-primary dark:hover:text-primary/80 font-medium transition-colors duration-200 font-poppins group flex items-center gap-1"
          >
            <span className="transform transition-transform group-hover:-translate-x-1">←</span>
            Back to login
          </a>
        </CardFooter>
      </Card>
    </div>
  )
}

export default ResetBox