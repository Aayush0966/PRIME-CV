import { updatePasswordForgot } from "@/app/actions/profile"
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardHeader, CardContent } from '@/components/ui/card'
import { Lock } from 'lucide-react'
import { redirect } from "next/navigation"

export function PasswordChange({ user }: { user: { _id: string } }) {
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
    <div className="min-h-screen flex items-center justify-center p-4 bg-background font-sans">

      <Card className="w-full max-w-md bg-card shadow-card border border-border">
        <CardHeader className="space-y-1">
          <div className="mx-auto rounded-full bg-primary/10 dark:bg-primary/20 p-3 w-14 h-14 flex items-center justify-center mb-4">
            <Lock className="h-7 w-7 text-primary dark:text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-center text-foreground">
            Change Password
          </h2>
          <p className="text-sm text-center text-muted-foreground">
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
                  className="pl-10 pr-10 w-full bg-background border-input hover:border-primary/50 focus:border-primary dark:focus:border-primary transition-colors duration-200"
                  required
                />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-muted-foreground" />
                </div>
              </div>

              <div className="relative">
                <Input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm New Password"
                  className="pl-10 pr-10 w-full bg-background border-input hover:border-primary/50 focus:border-primary dark:focus:border-primary transition-colors duration-200"
                  required
                />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-muted-foreground" />
                </div>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full bg-primary hover:bg-primary/90 dark:hover:bg-primary/90 text-primary-foreground font-medium py-2 px-4 transition-all duration-200"
            >
              Update Password
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
