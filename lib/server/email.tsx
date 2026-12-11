import 'server-only';
import { Resend } from 'resend';
import { EmailTemplate } from '@/components/forgot-password/email-template';

export async function sendEmail(email: string, token: string) {
  const resend = new Resend(process.env.RESEND_API_KEY);
  const { data, error } = await resend.emails.send({
    from: 'onboarding@resend.dev',
    to: email,
    subject: 'Reset your Prime CV password',
    react: <EmailTemplate email={email} token={token} />,
  });
  if (error) return error;
  return data;
}
