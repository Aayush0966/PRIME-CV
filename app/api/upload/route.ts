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

    const uploadResponse: { secure_url?: string } | undefined = await new Promise((resolve, reject) => {
      cloudinary.uploader.upload_stream(
        {
          folder: 'your_folder_name',
          allowed_formats: ['jpg', 'png', 'jpeg'],
        },
        (error, result) => {
          if (error) {
            return reject(error);
          }
          resolve(result);
        }
      ).end(buffer);
    });

    await connectDB();

    if (!session?.user?.email) {
      return NextResponse.json({ error: 'User not authenticated' }, { status: 401 });
    }

    await User.updateOne(
      { email: session.user.email }, 
      { $set: { image: uploadResponse?.secure_url } }
    );

    return NextResponse.json({ image: uploadResponse?.secure_url }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Error uploading file.', message: error }, { status: 500 });
  }
}
