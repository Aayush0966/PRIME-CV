import { NextRequest, NextResponse } from 'next/server';
import cloudinary from '../../../lib/cloudinary';
import User from '@/models/userModel';
import { connectDB } from '@/lib/dbConnect';
import { auth } from '@/auth';

export async function POST(req: NextRequest) {
  console.log("Starting POST request");

  const session = await auth();
  console.log("Session:", session);

  try {
    const formData = await req.formData();
    console.log("Form Data Retrieved:", formData);

    const file = formData.get('image') as File;
    if (!file) {
      console.log("No file uploaded");
      return NextResponse.json({ error: 'No file uploaded.' }, { status: 400 });
    }
    console.log("File Retrieved:", file);

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Encode the file to a base64 string
    const base64String = buffer.toString('base64');
    const base64Data = `data:${file.type};base64,${base64String}`;
    console.log("Base64 Data Prepared for Upload");

    const uploadResponse: { secure_url?: string } | undefined = await cloudinary.uploader.upload(base64Data, {
      folder: 'cv_images', 
      allowed_formats: ['jpg', 'png', 'jpeg'],
    });

    if (!uploadResponse || !uploadResponse.secure_url) {
      console.log("No secure URL returned from Cloudinary:", uploadResponse);
      return NextResponse.json({ error: 'Failed to retrieve upload URL from Cloudinary' }, { status: 500 });
    }
    console.log("Upload Response from Cloudinary:", uploadResponse);

    await connectDB();
    console.log("Connected to MongoDB");

    if (!session?.user?.email) {
      console.log("User not authenticated");
      return NextResponse.json({ error: 'User not authenticated' }, { status: 401 });
    }

    const updateResult = await User.updateOne(
      { email: session.user.email },
      { $set: { image: uploadResponse.secure_url } }
    );
    console.log("MongoDB Update Result:", updateResult);

    return NextResponse.json({ image: uploadResponse.secure_url }, { status: 200 });
  } catch (error: any) {
    console.error("Error during upload:", {
      message: error.message,
      stack: error.stack,
      name: error.name,
      code: error.http_code,
    });
    return NextResponse.json(
      { error: 'Error uploading file.', message: error.message },
      { status: 500 }
    );
  }
}
