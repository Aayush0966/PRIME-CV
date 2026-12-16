import MobileLogo from '../ui/MobileLogo'
import React from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Mail } from 'lucide-react'
import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui/card'
import { createResetToken } from '@/lib/dbConnect'
import { sendEmail } from '@/lib/server/email'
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
    <div className="min-h-screen flex-1 flex items-center justify-center p-4 prime-ambient font-sans">

      <Card className="prime-panel w-full max-w-md">
        <CardHeader className="space-y-1"><MobileLogo/>
          <div className="mx-auto rounded-full bg-primary/10 dark:bg-primary/20 p-3 w-14 h-14 flex items-center justify-center mb-4">
            <Mail className="h-7 w-7 text-primary dark:text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-center text-foreground">
            Reset your password
          </h2>
          <p className="text-sm text-center text-muted-foreground">
            Enter your email address and we&apos;ll send you a link to reset your password.
          </p>
        </CardHeader>
        
        <CardContent>
          <form action={handleReset} className="space-y-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-muted-foreground" />
              </div>
              <Input
                type="email"
                name="email"
                required
                className="pl-10 w-full bg-background border-input hover:border-primary/50 focus:border-primary dark:focus:border-primary transition-colors duration-200"
                placeholder="name@example.com"
              />
            </div>
            
            <Button
              type="submit"
              className="w-full bg-primary hover:bg-primary/90 dark:hover:bg-primary/90 text-primary-foreground font-medium py-2 px-4 transition-all duration-200"
            >
              Send reset link
            </Button>
          </form>
        </CardContent>

        <CardFooter className="justify-center">
          <a
            href="/signin"
            className="text-sm text-primary hover:text-primary/80 dark:text-primary dark:hover:text-primary/80 font-medium transition-colors duration-200 group flex items-center gap-1"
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