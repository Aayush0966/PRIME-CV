import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPage } from '@/components/legal/LegalPage';

export const metadata: Metadata = { title: 'Terms' };

export default function Page() {
  return (
    <LegalPage title="Terms" updated="December 2026">
      <p>By using Prime CV you agree to the following short terms.</p>
      <h2>Your content</h2>
      <p>The CV content you write is yours. You are responsible for it being accurate and for having the right to include it.</p>
      <h2>Acceptable use</h2>
      <ul>
        <li>Do not abuse the service, for example by automated bulk exports or attempts to break it.</li>
        <li>Do not use it to create misleading or unlawful documents.</li>
      </ul>
      <h2>No warranty</h2>
      <p>Prime CV is provided as is. AI suggestions and the CV score are guidance, not guarantees of any hiring outcome. Check every CV before sending it.</p>
      <h2>Accounts</h2>
      <p>An account is optional. You can delete yours at any time from Settings. How we handle data is described in the <Link className="font-medium text-primary underline-offset-2 hover:underline" href="/privacy">Privacy page</Link>.</p>
    </LegalPage>
  );
}
