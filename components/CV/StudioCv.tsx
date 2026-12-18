import React, { forwardRef } from 'react';
import type { CvData } from '@/types/CvData';
import { contactItems, prettyUrl } from '@/lib/cv/format';

/**
 * Studio — editorial two-column CV for designers.
 * A large name on warm paper, a wide column for work and a narrow rail for
 * tools, education and contact. Projects read as "selected work" with links
 * a recruiter can click straight to the portfolio.
 */

const PAPER = 'bg-[#fbf7f1]';
const INK = 'text-[#1c1917]';
const ACCENT = 'text-[#c2410c]';

const RailTitle = ({ children }: { children: React.ReactNode }) => (
  <h3 className="mb-2.5 text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#c2410c]">{children}</h3>
);
const MainTitle = ({ children }: { children: React.ReactNode }) => (
  <h3 className="mb-4 border-b border-[#1c1917] pb-1.5 font-display text-[18px] font-semibold tracking-[-0.01em]">{children}</h3>
);

const StudioCv = forwardRef<HTMLDivElement, { cvData: CvData }>(({ cvData }, ref) => {
  const d = cvData;
  const p = d?.profile;
  const c = d?.contact;
  const contact = contactItems(d, ['email', 'phone', 'address']);
  const web = [c?.portfolio, c?.website, c?.linkedin, c?.github].map(prettyUrl).filter(Boolean);

  return (
    <div ref={ref} className={`mx-auto w-[210mm] ${PAPER} font-sans ${INK}`}>
      <div aria-hidden className="cv-page-bg cv-page-bg-studio" />
      <header className="cv-above-bg flex items-end justify-between gap-8 px-12 pb-7 pt-11">
        <div>
          <h1 className="font-display text-[46px] font-bold leading-[0.95] tracking-[-0.035em]">
            {p?.firstName}
            <br />
            {p?.lastName}
          </h1>
          <p className={`mt-3 text-[15px] font-medium ${ACCENT}`}>{p?.jobTitle}</p>
        </div>
        {p?.imageUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={p.imageUrl} alt="" className="h-[96px] w-[96px] rounded-[18px] object-cover" />
        )}
      </header>

      <div className="cv-above-bg flex gap-9 px-12 pb-12">
        <main className="min-w-0 flex-1 space-y-7">
          {p?.about && <p className="text-[12.5px] leading-[1.75] text-[#44403c]">{p.about}</p>}

          {d?.projects?.length > 0 && (
            <section>
              <MainTitle>Selected work</MainTitle>
              <div className="space-y-5">
                {d.projects.map((pr, i) => (
                  <div key={i} data-entry>
                    <div className="flex items-baseline justify-between gap-3">
                      <h4 className="text-[13.5px] font-semibold">{pr.title}</h4>
                      <span className="whitespace-nowrap text-[10.5px] text-[#78716c]">{pr.period}</span>
                    </div>
                    {pr.description && <p className="mt-0.5 text-[12.5px] leading-[1.65] text-[#44403c]">{pr.description}</p>}
                    {pr.technologies?.length > 0 && (
                      <p className="mt-1 text-[11px] text-[#78716c]">{pr.technologies.join('  ·  ')}</p>
                    )}
                    {(pr.projectUrl || pr.githubUrl) && (
                      <p className={`mt-0.5 text-[11px] ${ACCENT}`}>{[pr.projectUrl, pr.githubUrl].map(prettyUrl).filter(Boolean).join('   ')}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {d?.experience?.length > 0 && (
            <section>
              <MainTitle>Experience</MainTitle>
              <div className="space-y-5">
                {d.experience.map((e, i) => (
                  <div key={i} data-entry>
                    <div className="flex items-baseline justify-between gap-3">
                      <h4 className="text-[13.5px] font-semibold">
                        {e.title}
                        {e.company && <span className="font-normal text-[#78716c]">, {e.company}</span>}
                      </h4>
                      <span className="whitespace-nowrap text-[10.5px] text-[#78716c]">{e.period}</span>
                    </div>
                    {e.achievements?.length > 0 && (
                      <ul className="mt-1.5 space-y-1">
                        {e.achievements.map((a, j) => (
                          <li key={j} className="relative pl-3.5 text-[12.5px] leading-[1.6] text-[#44403c]">
                            <span className={`absolute left-0 ${ACCENT}`}>•</span>
                            {a}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>

        <aside className="w-[31%] shrink-0 space-y-6 border-l border-[#e7ddd0] pl-7 pt-0.5">
          {(contact.length > 0 || web.length > 0) && (
            <section>
              <RailTitle>Contact</RailTitle>
              <ul className="space-y-1 text-[11.5px] leading-normal text-[#44403c] wrap-anywhere">
                {contact.map((x, i) => <li key={i}>{x}</li>)}
                {web.map((x, i) => <li key={`w${i}`} className={ACCENT}>{x}</li>)}
              </ul>
            </section>
          )}

          {d?.hardSkills?.length > 0 && (
            <section>
              <RailTitle>Tools &amp; craft</RailTitle>
              <ul className="space-y-1 text-[11.5px] text-[#44403c]">
                {d.hardSkills.map((s, i) => <li key={i}>{s}</li>)}
              </ul>
            </section>
          )}

          {d?.softSkills?.length > 0 && (
            <section>
              <RailTitle>Strengths</RailTitle>
              <ul className="space-y-1 text-[11.5px] text-[#44403c]">
                {d.softSkills.map((s, i) => <li key={i}>{s}</li>)}
              </ul>
            </section>
          )}

          {d?.education?.length > 0 && (
            <section>
              <RailTitle>Education</RailTitle>
              <div className="space-y-2.5 text-[11.5px]">
                {d.education.map((e, i) => (
                  <div key={i} data-entry>
                    <p className="font-semibold leading-snug">{e.degree || e.institution}</p>
                    {e.degree && <p className="text-[#44403c]">{e.institution}</p>}
                    <p className="text-[#78716c]">{[e.period, e.gpa && `GPA ${e.gpa}`].filter(Boolean).join(' · ')}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {(d?.awards?.length > 0 || (d?.certifications?.length ?? 0) > 0) && (
            <section>
              <RailTitle>Recognition</RailTitle>
              <ul className="space-y-1.5 text-[11.5px] text-[#44403c]">
                {d.awards?.map((a, i) => <li key={`a${i}`}>{a.title}{a.year && <span className="text-[#78716c]"> · {a.year}</span>}</li>)}
                {d.certifications?.map((a, i) => <li key={`c${i}`}>{a.title}{a.year && <span className="text-[#78716c]"> · {a.year}</span>}</li>)}
              </ul>
            </section>
          )}

          {d?.languages?.length > 0 && (
            <section>
              <RailTitle>Languages</RailTitle>
              <ul className="space-y-1 text-[11.5px] text-[#44403c]">
                {d.languages.map((l, i) => <li key={i}>{l.name} <span className="text-[#78716c]">· {l.level}</span></li>)}
              </ul>
            </section>
          )}
        </aside>
      </div>
    </div>
  );
});
StudioCv.displayName = 'StudioCv';
export default StudioCv;
