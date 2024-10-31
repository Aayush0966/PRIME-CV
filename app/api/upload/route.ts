import { NextRequest, NextResponse } from 'next/server';
import cloudinary from '../../../lib/cloudinary';

export async function POST(req: NextRequest) {
  try {
    // Convert NextRequest to readable form data
    const formData = await req.formData();
    const file = formData.get('image') as File;
    
    if (!file) {
      return NextResponse.json({ error: 'No file uploaded.' }, { status: 400 });
    }

    // Upload to Cloudinary directly
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    return new Promise((resolve, reject) => {
      cloudinary.uploader.upload_stream(
        {
          folder: 'your_folder_name',
          allowed_formats: ['jpg', 'png', 'jpeg'],
        },
        (error, result) => {
          if (error) {
            console.error('Cloudinary upload error:', error);
            resolve(NextResponse.json({ error: 'Error uploading file.' }, { status: 500 }));
          } else {
            resolve(NextResponse.json({ imageUrl: result?.secure_url }, { status: 200 }));
          }
        }
      ).end(buffer);
    });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json({ error: 'Error uploading file.' }, { status: 500 });
  }
}
