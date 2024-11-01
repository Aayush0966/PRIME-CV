import { NextResponse } from 'next/server'
import User from '@/models/userModel'
import { connectDB } from '@/lib/dbConnect';
import { saltAndHashPassword } from '@/utils/password';
export async function POST(request: Request) {
  try {
    await connectDB();
    const formData = await request.json()
    const { fullName, email, password } = formData

    // Validate required fields
    if (!fullName || !email || !password) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email })

    if (existingUser) {
      return NextResponse.json(
        { error: 'User with this email already exists' },
        { status: 400 }
      )
    }

    // Hash password before saving
    const hashedPassword = await saltAndHashPassword(password)

    // Create new user
    await User.create({
      fullName,
      email,
      password: hashedPassword
    })

    return NextResponse.json({
      success: true,
      message: "User created successfully"
    })

  } catch (error) {
    console.error('Signup error:', error)
    return NextResponse.json(
      { error: 'Failed to process signup' },
      { status: 500 }
    )
  }
}
