import { PasswordChange } from "@/components/forgot-password/PasswordChange"
import { getUserByToken } from "@/lib/dbConnect"

export default async function Page({ params }: { params: Promise<{ token: string }> }) {
  const token = (await params).token
  const user = await getUserByToken(token)

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      {user === null ? (
        <div className="p-8 rounded-lg bg-card text-card-foreground shadow-card border border-border">
          <h2 className="text-2xl font-bold text-primary dark:text-primary text-center">
            Invalid or Expired Link
          </h2>
          <p className="mt-2 text-muted-foreground text-center">
            This password reset link is no longer valid. Please request a new one.
          </p>
        </div>
      ) : (
        <PasswordChange user={{ _id: user._id.toString() }} />
      )}
    </div>
  )
}