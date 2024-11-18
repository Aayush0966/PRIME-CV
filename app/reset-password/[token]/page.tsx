import { PasswordChange } from "@/components/forgot-password/PasswordChange"
import { getUserByToken } from "@/lib/dbConnect"

export default async function Page({ params }: { params: Promise<{ token: string }> }) {
  const token = (await params).token
  const user = await getUserByToken(token)
  const userData = {
    _id: user?._id.toString(),
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background dark:bg-darkBackground">
      {user === null ? (
        <div className="p-8 rounded-lg bg-white/80 dark:bg-darkBackground/80 backdrop-blur-sm shadow-xl border-0">
          <h2 className="text-2xl font-bold text-primary dark:text-primary text-center">
            Invalid or Expired Link
          </h2>
          <p className="mt-2 text-gray-600 dark:text-gray-400 text-center">
            This password reset link is no longer valid. Please request a new one.
          </p>
        </div>
      ) : (
        <PasswordChange user={userData} />
      )}
    </div>
  )
}