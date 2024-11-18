'use server'

import { connectDB } from "@/lib/dbConnect";
import User from "@/models/userModel";
import { comparePasswords, saltAndHashPassword } from "@/lib/utils/password";
import { revalidatePath } from 'next/cache'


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
    await user.save({validateBeforeSave: false});

    revalidatePath('/settings')
    
    return { success: true };
  } catch (error) {
    console.error('Error in updateProfile:', error);
    return { success: false, error: 'Failed to update profile' };
  }
} 

export async function updatePassword(currentPassword: string, newPassword: string, id: string) {
  await connectDB();
  const user = await User.findById(id);
  if (!user) {
    return { success: false, error: 'User not found' };
  }
  const isMatch = await comparePasswords(currentPassword, user.password as string);
  if (!isMatch) {
    return { success: false, error: 'Incorrect current password' };
  }
  const hashedPassword = await saltAndHashPassword(newPassword);   
  user.password = hashedPassword;
  await user.save({validateBeforeSave: false});
  return { success: true };
}

export async function updatePasswordForgot(newPassword: string, id: string) {
  await connectDB();
  const user = await User.findById(id);
  if (!user) {
    return { success: false, error: 'User not found' };
  }
  const hashedPassword = await saltAndHashPassword(newPassword);   
  user.password = hashedPassword;
  user.resetToken = undefined;
  user.resetTokenExpiry = undefined;
  await user.save({validateBeforeSave: false});
  return { success: true };
}

export async function deleteAccount(id: string) {
  await connectDB();
  const user = await User.findById(id);
  if (!user) {
    return { success: false, error: 'User not found' };
  }
  await user.deleteOne();
  return { success: true };
}