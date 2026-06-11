import { NextResponse } from 'next/server'
import User from '@/models/userModel'
import { connectDB } from '@/lib/dbConnect'
import { saltAndHashPassword } from '@/lib/utils/password'

export async function POST(request: Request) {
  console.time('SIGNUP_TOTAL')

  try {
    console.log('🚀 Signup request received')

    console.time('DB_CONNECT')
    await connectDB()
    console.timeEnd('DB_CONNECT')

    console.time('PARSE_BODY')
    const formData = await request.json()
    console.timeEnd('PARSE_BODY')

    const { name, email, password } = formData

    console.log('📧 Email:', email)

    // Validate required fields
    console.time('VALIDATION')

    if (!name || !email || !password) {
      console.timeEnd('VALIDATION')

      console.log('❌ Missing required fields')

      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

    console.timeEnd('VALIDATION')

    // Check if user already exists
    console.time('CHECK_EXISTING_USER')

    const existingUser = await User.findOne({ email })

    console.timeEnd('CHECK_EXISTING_USER')

    if (existingUser) {
      console.log('❌ User already exists')

      console.timeEnd('SIGNUP_TOTAL')

      return NextResponse.json(
        { error: 'User with this email already exists' },
        { status: 400 }
      )
    }

    // Hash password
    console.time('HASH_PASSWORD')

    const hashedPassword = await saltAndHashPassword(password)

    console.timeEnd('HASH_PASSWORD')

    // Create user
    console.time('CREATE_USER')

    await User.create({
      name,
      email,
      password: hashedPassword,
    })

    console.timeEnd('CREATE_USER')

    console.log('✅ User created successfully')

    console.timeEnd('SIGNUP_TOTAL')

    return NextResponse.json({
      success: true,
      message: 'User created successfully',
    })
  } catch (error) {
    console.error('❌ Signup error:', error)

    console.timeEnd('SIGNUP_TOTAL')

    return NextResponse.json(
      { error: 'Failed to process signup' },
      { status: 500 }
    )
  }
}
