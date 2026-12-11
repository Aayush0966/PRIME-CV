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
    <div className="min-h-screen flex items-center justify-center bg-background">

      <Card className="w-full max-w-md bg-card shadow-card border border-border mx-4">
        <CardHeader className="space-y-1">
          <div className="mx-auto rounded-full bg-success/12 p-3 w-14 h-14 flex items-center justify-center mb-4">
            <Check className="h-7 w-7 text-success" />
          </div>
          <h2 className="text-2xl font-bold text-center text-foreground">
            Password Reset Successful
          </h2>
          <p className="text-sm text-center text-muted-foreground">
            Your password has been successfully reset. You can now sign in with your new password.
          </p>
        </CardHeader>

        <CardContent className="flex justify-center">
          <Link href="/signin">
            <Button className="bg-primary hover:bg-primary/90 dark:hover:bg-primary/90 text-primary-foreground font-medium py-2 px-8 transition-all duration-200">
              Sign In
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}
