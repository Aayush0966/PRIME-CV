import { getUserByToken } from '@/lib/dbConnect'
import { NextResponse } from 'next/server'


export async function POST(request: Request) {
  try {
    const { code } = await request.json()

    // Validate code format
    if (!code || code.length !== 6) {
      return NextResponse.json(
        { error: 'Invalid code format' },
        { status: 400 }
      )
    }
    const resetToken = await getUserByToken(code)

    if (!resetToken) {
      return NextResponse.json(
        { error: 'Invalid or expired code' },
        { status: 400 }
      )
    }

    // Code is valid
    return NextResponse.json({
      message: 'Code validated successfully',
      userId: resetToken._id
    })

  } catch (error) {
    console.error('Error validating code:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
