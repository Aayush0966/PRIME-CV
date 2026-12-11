import { Card, CardHeader, CardContent } from '@/components/ui/card'
import { Mail } from 'lucide-react'

export default function Page() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">

      <Card className="w-full max-w-md bg-card shadow-card border border-border mx-4">
        <CardHeader className="space-y-1">
          <div className="mx-auto rounded-full bg-primary/10 dark:bg-primary/20 p-3 w-14 h-14 flex items-center justify-center mb-4">
            <Mail className="h-7 w-7 text-primary dark:text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-center text-foreground">
            Check Your Email
          </h2>
          <p className="text-sm text-center text-muted-foreground">
            We&apos;ve sent you a password reset link. Please check your email and follow the instructions to reset your password.
          </p>
        </CardHeader>

        <CardContent>
          <p className="text-sm text-center text-muted-foreground mt-4">
            If you don&apos;t see the email in your inbox, please check your spam folder.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}