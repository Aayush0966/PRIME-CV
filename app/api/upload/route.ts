import { NextRequest, NextResponse } from 'next/server';
import cloudinary from '../../../lib/cloudinary';
import User from '@/models/userModel';
import { connectDB } from '@/lib/dbConnect';
import { auth } from '@/auth';

export async function POST(req: NextRequest) {
  const session = await auth();

  try {
    const formData = await req.formData();

    const file = formData.get('image') as File;
    if (!file) {
      return NextResponse.json({ error: 'No file uploaded.' }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const base64String = buffer.toString('base64');
    const base64Data = `data:${file.type};base64,${base64String}`;

    const uploadResponse: { secure_url?: string } | undefined = await cloudinary.uploader.upload(base64Data, {
      folder: 'cv_images', 
      allowed_formats: ['jpg', 'png', 'jpeg'],
    });

    if (!uploadResponse || !uploadResponse.secure_url) {
      return NextResponse.json({ error: 'Failed to retrieve upload URL from Cloudinary' }, { status: 500 });
    }

    await connectDB();

    if (!session?.user?.email) {
      return NextResponse.json({ error: 'User not authenticated' }, { status: 401 });
    }

    await User.updateOne(
      { email: session.user.email },
      { $set: { image: uploadResponse.secure_url } }
    );

    return NextResponse.json({ image: uploadResponse.secure_url }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Error uploading file.', message: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
