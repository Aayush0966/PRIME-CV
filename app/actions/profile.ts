'use server'

import { connectDB } from "@/lib/dbConnect";
import User from "@/models/userModel";


export async function getUser(id: string) {
  await connectDB();
  const user = await User.findById(id);
  const sanitizedUserData = {
    _id: user?._id.toString(),
    name: user?.name,
    email: user?.email,
    image: user?.image,
    provider: user?.provider
  };
  return sanitizedUserData;
}

export async function updateProfile(formData: FormData, id: string) {
    
  const data = {
    name: formData.get('name') as string,
    email: formData.get('email') as string,
  };

  try {
    await connectDB();
    const user = await User.findById(id);

    if (!user) {
      return { success: false, error: 'User not found' };
    }

    user.name = data.name;
    user.email = data.email;
    const newUser = await user.save({validateBeforeSave: false});

    return { success: true };
  } catch (error) {
    console.error('Error in updateProfile:', error);
    return { success: false, error: 'Failed to update profile' };
  }
} 