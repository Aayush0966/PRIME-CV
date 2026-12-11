import React, { forwardRef } from 'react';
import type { CvData } from '@/types/CvData';
import { contactItems, prettyUrl } from '@/lib/cv/format';

/**
 * Stack — single-column developer CV.
 * Skills and links lead (that is what a hiring engineer scans first), projects
 * carry their stack inline, dates and technologies are set in mono for scanning.
 * Plain text, linear reading order: ATS-safe.
 */

const INK = 'text-[#14201f]';
const ACCENT = 'text-[#0f6b62]';

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section>
    <h3 className="mb-3 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0f6b62]">
      {title}
      <span className="h-px flex-1 bg-[#cfe3e0]" />
    </h3>
    {children}
  </section>
);

const StackCv = forwardRef<HTMLDivElement, { cvData: CvData }>(({ cvData }, ref) => {
  const d = cvData;
  const p = d?.profile;
  const c = d?.contact;
  const links = contactItems(d, ['email', 'phone', 'address']);
  const web = [c?.github, c?.portfolio, c?.website, c?.linkedin].map(prettyUrl).filter(Boolean);

  return (
    <div ref={ref} className={`mx-auto w-[210mm] bg-white font-sans ${INK}`}>
      <div className="px-12 py-11">
        <header>
          <h1 className="text-[36px] font-bold leading-none tracking-[-0.025em]">
            {p?.firstName} {p?.lastName}
          </h1>
          <p className={`mt-2 text-[16px] font-medium ${ACCENT}`}>{p?.jobTitle}</p>
          {(links.length > 0 || web.length > 0) && (
            <div className="mt-4 space-y-1 text-[11.5px] text-[#3c4b49]">
              {links.length > 0 && <p>{links.join('  ·  ')}</p>}
              {web.length > 0 && <p className="font-mono text-[11px]">{web.join('   ')}</p>}
            </div>
          )}
        </header>

        <div className="mt-8 space-y-7">
          {p?.about && (
            <p className="text-[12.5px] leading-[1.7] text-[#2c3a38]">{p.about}</p>
          )}

          {(d?.hardSkills?.length > 0 || d?.softSkills?.length > 0) && (
            <Section title="Skills">
              <div className="space-y-1.5 text-[12.5px]">
                {d.hardSkills?.length > 0 && (
                  <p>
                    <span className="font-semibold">Technical </span>
                    <span className="text-[#2c3a38]">{d.hardSkills.join(', ')}</span>
                  </p>
                )}
                {d.softSkills?.length > 0 && (
                  <p>
                    <span className="font-semibold">Working style </span>
                    <span className="text-[#2c3a38]">{d.softSkills.join(', ')}</span>
                  </p>
                )}
              </div>
            </Section>
          )}

          {d?.experience?.length > 0 && (
            <Section title="Experience">
              <div className="space-y-5">
                {d.experience.map((e, i) => (
                  <div key={i} data-entry>
                    <div className="flex items-baseline justify-between gap-4">
                      <h4 className="text-[14px] font-semibold">
                        {e.title}
                        {e.company && <span className={`font-medium ${ACCENT}`}> · {e.company}</span>}
                      </h4>
                      <span className="whitespace-nowrap font-mono text-[10.5px] text-[#5b6b69]">{e.period}</span>
                    </div>
                    {e.achievements?.length > 0 && (
                      <ul className="mt-1.5 space-y-1">
                        {e.achievements.map((a, j) => (
                          <li key={j} className="relative pl-4 text-[12.5px] leading-[1.6] text-[#2c3a38]">
                            <span className={`absolute left-0 ${ACCENT}`}>–</span>
                            {a}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </Section>
          )}

          {d?.projects?.length > 0 && (
            <Section title="Projects">
              <div className="space-y-4">
                {d.projects.map((pr, i) => (
                  <div key={i} data-entry>
                    <div className="flex items-baseline justify-between gap-4">
                      <h4 className="text-[13.5px] font-semibold">{pr.title}</h4>
                      <span className="whitespace-nowrap font-mono text-[10.5px] text-[#5b6b69]">{pr.period}</span>
                    </div>
                    {pr.description && (
                      <p className="mt-0.5 text-[12.5px] leading-[1.6] text-[#2c3a38]">{pr.description}</p>
                    )}
                    {pr.technologies?.length > 0 && (
                      <p className="mt-1 font-mono text-[10.5px] text-[#0f6b62]">{pr.technologies.join(' / ')}</p>
                    )}
                    {(pr.projectUrl || pr.githubUrl) && (
                      <p className="mt-0.5 font-mono text-[10.5px] text-[#5b6b69]">
                        {[pr.projectUrl, pr.githubUrl].map(prettyUrl).filter(Boolean).join('   ')}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </Section>
          )}

          {d?.education?.length > 0 && (
            <Section title="Education">
              <div className="space-y-2.5">
                {d.education.map((e, i) => (
                  <div key={i} data-entry className="flex items-baseline justify-between gap-4">
                    <div className="text-[12.5px]">
                      <span className="font-semibold">{e.degree || e.institution}</span>
                      {e.degree && <span className="text-[#2c3a38]"> · {e.institution}</span>}
                      {e.gpa && <span className="text-[#5b6b69]"> · GPA {e.gpa}</span>}
                    </div>
                    <span className="whitespace-nowrap font-mono text-[10.5px] text-[#5b6b69]">{e.period}</span>
                  </div>
                ))}
              </div>
            </Section>
          )}

          {(d?.certifications?.length ?? 0) > 0 && (
            <Section title="Certifications">
              <ul className="space-y-1 text-[12.5px]">
                {d.certifications!.map((x, i) => (
                  <li key={i} data-entry>
                    <span className="font-semibold">{x.title}</span>
                    <span className="text-[#5b6b69]">{[x.issuer, x.year].filter(Boolean).length ? ` · ${[x.issuer, x.year].filter(Boolean).join(', ')}` : ''}</span>
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {d?.languages?.length > 0 && (
            <Section title="Languages">
              <p className="text-[12.5px] text-[#2c3a38]">
                {d.languages.map((l) => `${l.name} (${l.level})`).join('  ·  ')}
              </p>
            </Section>
          )}
        </div>
      </div>
    </div>
  );
});
StackCv.displayName = 'StackCv';
export default StackCv;
