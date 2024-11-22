import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { EmailTemplate } from "@/components/forgot-password/email-template";
import { Resend } from 'resend';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(input: string | number): string {
  const date = new Date(input)
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })
}


export const templates = [
  {
    id: 1,
    title: "Developer",
    imageUrl: "/cv/TemplatesImage1.png",
    category: "Developer",
  },
  {
    id: 2,
    title: "Modern",
    imageUrl: "/cv/TemplatesImage2.png",
    category: "Modern",
  },
  {
    id: 3,
    title: "Minimalist",
    imageUrl: "/cv/TemplatesImage3.png",
    category: "Universal",
  },
  {
    id: 4,
    title: "Creative",
    imageUrl: "/cv/TemplatesImage4.png",
    category: "Creative",
  },
  {
    id: 5,
    title: "Extra",
    imageUrl: "/cv/TemplatesImage5.png",
    category: "Extra",
  }
];


export const sendEmail = async (email: string, token: string) => {
  const resend = new Resend(process.env.RESEND_API_KEY);
  const { data, error } = await resend.emails.send({
    from: 'onboarding@resend.dev',
    to: email,
    subject: 'Reset Password',
    react: EmailTemplate({ email, token }),
  });

  if (error) {
    return error;
  }
  return data;
}