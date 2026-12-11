import type { CvData } from '@/types/CvData';
import { contactItems, fullName } from '@/lib/cv/format';
import { greeting, signoff } from '@/lib/cv/cover';

/** A4 cover letter. Shares its look with the CV templates: plain text, one accent rule. */
export default function CoverLetter({ cvData, fill = false }: { cvData: CvData; fill?: boolean }) {
  const name = fullName(cvData) || 'Your Name';
  const items = contactItems(cvData, ['email', 'phone', 'address', 'linkedin', 'portfolio', 'website']);
  const paragraphs = (cvData.coverLetter?.body ?? '').split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
  const t = cvData.target;
  const date = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <div className={`mx-auto w-[210mm] ${fill ? 'min-h-[297mm]' : ''} bg-white px-[22mm] py-[20mm] font-sans text-[11.5px] leading-[1.65] text-neutral-800`}>
      <header className="border-b-2 border-neutral-900 pb-4">
        <h1 className="text-[26px] font-semibold leading-tight tracking-tight text-neutral-950">{name}</h1>
        {cvData.profile.jobTitle && <p className="mt-0.5 text-[13px] text-neutral-600">{cvData.profile.jobTitle}</p>}
        {items.length > 0 && <p className="mt-2 text-[10.5px] text-neutral-500">{items.join('  ·  ')}</p>}
      </header>

      <p className="mt-8 text-[11px] text-neutral-500">{date}</p>

      {(t?.company || t?.role) && (
        <div className="mt-5 text-[11.5px]">
          {cvData.coverLetter?.recipient && <p className="font-medium text-neutral-900">{cvData.coverLetter.recipient}</p>}
          {t?.company && <p>{t.company}</p>}
          {t?.role && <p className="text-neutral-500">Re: {t.role}</p>}
        </div>
      )}

      <p className="mt-8 font-medium text-neutral-900">{greeting(cvData)}</p>
      <div className="mt-4 space-y-4">
        {paragraphs.map((p, i) => (
          <p key={i} className="whitespace-pre-line">{p}</p>
        ))}
      </div>

      <div className="mt-8" style={{ breakInside: 'avoid' }}>
        <p>{signoff(cvData)}</p>
        <p className="mt-6 font-semibold text-neutral-950">{name}</p>
      </div>
    </div>
  );
}
