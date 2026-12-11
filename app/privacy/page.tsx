import type { Metadata } from 'next';
import { LegalPage } from '@/components/legal/LegalPage';

export const metadata: Metadata = { title: 'Privacy' };

export default function Page() {
  return (
    <LegalPage title="Privacy" updated="December 2026">
      <p>Prime CV works without an account. This page says plainly what happens to your data.</p>
      <h2>Without an account</h2>
      <ul>
        <li>Your CV, chosen template and preferences are saved in your browser (local storage) on your device.</li>
        <li>When you download a PDF, your CV is sent to our server to be rendered, then returned to you. We do not store it.</li>
        <li>If you use the AI writing helpers, the text you ask it to improve is sent to our AI provider to produce a suggestion. It is not saved by us.</li>
      </ul>
      <h2>With an account</h2>
      <ul>
        <li>We store your name, email, a hashed password, an optional profile photo, and a copy of your CV so it can sync between devices.</li>
        <li>You can delete your account and its data from Settings.</li>
      </ul>
      <h2>What we do not do</h2>
      <ul>
        <li>We do not sell your data or show ads.</li>
        <li>We do not read your CV for any purpose other than rendering and the features you trigger.</li>
      </ul>
      <h2>Contact</h2>
      <p>Questions or deletion requests: open an issue on the project repository.</p>
    </LegalPage>
  );
}
