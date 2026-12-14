import { NextResponse } from 'next/server'
import User from '@/models/userModel'
import { connectDB } from '@/lib/dbConnect'
import { saltAndHashPassword } from '@/lib/utils/password'

// Signup is a public endpoint with no cookies involved, so any origin may
// call it. The preflight must answer or browsers block cross-origin calls
// (e.g. from a Vercel preview deployment).
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsHeaders })
}

export async function POST(request: Request) {
  try {
    await connectDB()
    
    const formData = await request.json()
    const { name, email, password } = formData

    // Validate required fields
    if (!name || !email || !password) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400, headers: corsHeaders }
      )
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email })

    if (existingUser) {
      return NextResponse.json(
        { error: 'User with this email already exists' },
        { status: 400, headers: corsHeaders }
      )
    }

    // Hash password
    const hashedPassword = await saltAndHashPassword(password)

    // Create user
    await User.create({
      name,
      email,
      password: hashedPassword,
    })

    return NextResponse.json(
      {
        success: true,
        message: 'User created successfully',
      },
      { headers: corsHeaders }
    )
  } catch (error) {
    console.error('Signup error:', error)
    
    return NextResponse.json(
      { error: 'Failed to process signup' },
      { status: 500, headers: corsHeaders }
    )
  }
}
