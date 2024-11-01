import { NextRequest, NextResponse } from 'next/server';
import cloudinary from '../../../lib/cloudinary';
import User from '@/models/userModel';
import { connectDB } from '@/lib/dbConnect';
import { auth } from '@/auth';


export async function POST(req: NextRequest) {
  console.log('Starting upload process...');
  const session = await auth();
  console.log('Session:', session);

  try {
    // Convert NextRequest to readable form data
    const formData = await req.formData();
    const file = formData.get('image') as File;
    console.log('File received:', file?.name, 'Size:', file?.size);
    
    if (!file) {
      console.log('No file found in request');
      return NextResponse.json({ error: 'No file uploaded.' }, { status: 400 });
    }

    // Upload to Cloudinary directly
    console.log('Converting file to buffer...');
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    console.log('Buffer created, size:', buffer.length);

    return new Promise( (resolve, reject) => {
      console.log('Starting Cloudinary upload...');
      cloudinary.uploader.upload_stream(
        {
          folder: 'your_folder_name',
          allowed_formats: ['jpg', 'png', 'jpeg'],
        },
        async (error, result) => {
          if (error) {
            console.error('Cloudinary upload error:', error);
            console.error('Error details:', JSON.stringify(error, null, 2));
            resolve(NextResponse.json({ error: 'Error uploading file.' }, { status: 500 }));
          } else {
            console.log('Cloudinary upload successful:', result?.secure_url);
            console.log('Connecting to database...');
            await connectDB();
            if (!session?.user?.email) {
              console.log('No user email found in session');
              resolve(NextResponse.json({ error: 'User not authenticated' }, { status: 401 }));
              return;
            }

            console.log('Updating user document for email:', session.user.email);
            await User.updateOne(
              { email: session.user.email }, 
              { $set: { image: result?.secure_url } }
            );

           
            console.log('Updating session user imageUrl:', result?.secure_url);
           
            console.log(session.user.image);
            

            console.log('Database update complete');
            resolve(NextResponse.json({ image: result?.secure_url }, { status: 200 }));
          }
        }).end(buffer);
    });
  } catch (error) {
    console.error('Upload error:', error);
    console.error('Full error details:', JSON.stringify(error, null, 2));
    return NextResponse.json({ error: 'Error uploading file.' }, { status: 500 });
  }
}
