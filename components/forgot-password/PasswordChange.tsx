import { updatePasswordForgot } from "@/app/actions/profile"
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui/card'
import { Eye, EyeOff, Lock, KeyRound, ShieldCheck } from 'lucide-react'
import { redirect } from "next/navigation"

export function PasswordChange({ user }: { user: any }) {
  async function handlePasswordChange(formData: FormData) {
    'use server'
    const newPassword = formData.get('newPassword')?.toString();
    const confirmPassword = formData.get('confirmPassword')?.toString();
    
    if (!newPassword || !confirmPassword || confirmPassword !== newPassword) {
      return;
    }
    const data = await updatePasswordForgot(newPassword, user._id);
    if (data.success) {
      redirect('/reset-password/success')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background dark:bg-darkBackground font-sans">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -inset-[10px] opacity-50 filter blur-3xl">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rotate-12 bg-primary/30 dark:bg-primary/20 rounded-full animate-blob"></div>
          <div className="absolute top-1/3 right-1/3 w-72 h-72 bg-lightAccent/20 dark:bg-lightAccent/10 rounded-full animate-blob animation-delay-2000"></div>
        </div>
      </div>

      <Card className="w-full max-w-md relative backdrop-blur-sm bg-white/80 dark:bg-darkBackground/80 shadow-xl border-0">
        <CardHeader className="space-y-1">
          <div className="mx-auto rounded-full bg-primary/10 dark:bg-primary/20 p-3 w-14 h-14 flex items-center justify-center mb-4">
            <Lock className="h-7 w-7 text-primary dark:text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-center text-secondary dark:text-white font-poppins">
            Change Password
          </h2>
          <p className="text-sm text-center text-secondaryText dark:text-gray-400 font-roboto">
            Please choose a new password
          </p>
        </CardHeader>

        <CardContent>
          <form action={handlePasswordChange} className="space-y-4">
            <div className="space-y-4">
              <div className="relative">
                <Input
                  type="password"
                  name="newPassword"
                  placeholder="New Password"
                  className="pl-10 pr-10 w-full bg-background dark:bg-darkBackground border-input hover:border-primary/50 focus:border-primary dark:focus:border-primary transition-colors duration-200 font-roboto"
                  required
                />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-secondaryText dark:text-gray-500" />
                </div>
              </div>

              <div className="relative">
                <Input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm New Password"
                  className="pl-10 pr-10 w-full bg-background dark:bg-darkBackground border-input hover:border-primary/50 focus:border-primary dark:focus:border-primary transition-colors duration-200 font-roboto"
                  required
                />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-secondaryText dark:text-gray-500" />
                </div>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full bg-primary hover:bg-primary/90 dark:bg-primary dark:hover:bg-primary/90 text-white font-medium py-2 px-4 transition-all duration-200 font-poppins"
            >
              Update Password
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
