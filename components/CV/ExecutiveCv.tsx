import React, { forwardRef } from 'react';
import type { CvData } from '@/types/CvData';
import { contactItems } from '@/lib/cv/format';

/**
 * Executive — serif, restrained, single column.
 * Centered name over a thin double rule, small-caps section headings and a
 * compact two-column skills grid. Reads as established and calm; plain text
 * throughout so it parses cleanly in applicant tracking systems.
 */

const NAVY = 'text-[#1d2740]';

const Heading = ({ children }: { children: React.ReactNode }) => (
  <h3 className={`mb-3 border-b border-[#1d2740]/35 pb-1 font-serif text-[12.5px] font-semibold uppercase tracking-[0.18em] ${NAVY}`}>
    {children}
  </h3>
);

const ExecutiveCv = forwardRef<HTMLDivElement, { cvData: CvData }>(({ cvData }, ref) => {
  const d = cvData;
  const p = d?.profile;
  const contact = contactItems(d);
  const skills = [...(d?.hardSkills ?? []), ...(d?.softSkills ?? [])];

  return (
    <div ref={ref} className="mx-auto w-[210mm] bg-white font-serif text-[#26262b]">
      <div className="px-[52px] py-12">
        <header className="border-b-[3px] border-double border-[#1d2740] pb-5 text-center">
          <h1 className={`text-[34px] font-semibold leading-none tracking-[0.02em] ${NAVY}`}>
            {p?.firstName} {p?.lastName}
          </h1>
          {p?.jobTitle && <p className="mt-2.5 text-[14px] italic text-[#4a4e5c]">{p.jobTitle}</p>}
          {contact.length > 0 && (
            <p className="mt-3 font-sans text-[11px] leading-[1.7] text-[#4a4e5c]">{contact.join('   |   ')}</p>
          )}
        </header>

        <div className="mt-7 space-y-6">
          {p?.about && (
            <section>
              <Heading>Profile</Heading>
              <p className="text-[12.5px] leading-[1.75]">{p.about}</p>
            </section>
          )}

          {d?.experience?.length > 0 && (
            <section>
              <Heading>Professional experience</Heading>
              <div className="space-y-[18px]">
                {d.experience.map((e, i) => (
                  <div key={i} data-entry>
                    <div className="flex items-baseline justify-between gap-4">
                      <h4 className={`text-[13.5px] font-semibold ${NAVY}`}>{e.company || e.title}</h4>
                      <span className="whitespace-nowrap font-sans text-[10.5px] text-[#5d6171]">{e.period}</span>
                    </div>
                    {e.company && <p className="text-[12.5px] italic text-[#4a4e5c]">{e.title}</p>}
                    {e.achievements?.length > 0 && (
                      <ul className="mt-1.5 list-disc space-y-1 pl-5 marker:text-[#1d2740]">
                        {e.achievements.map((a, j) => (
                          <li key={j} className="text-[12.5px] leading-[1.6]">{a}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {d?.projects?.length > 0 && (
            <section>
              <Heading>Selected projects</Heading>
              <div className="space-y-3.5">
                {d.projects.map((pr, i) => (
                  <div key={i} data-entry>
                    <div className="flex items-baseline justify-between gap-4">
                      <h4 className={`text-[13px] font-semibold ${NAVY}`}>{pr.title}</h4>
                      <span className="whitespace-nowrap font-sans text-[10.5px] text-[#5d6171]">{pr.period}</span>
                    </div>
                    {pr.description && <p className="text-[12.5px] leading-[1.6]">{pr.description}</p>}
                    {pr.technologies?.length > 0 && (
                      <p className="font-sans text-[10.5px] text-[#5d6171]">{pr.technologies.join(', ')}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {d?.education?.length > 0 && (
            <section>
              <Heading>Education</Heading>
              <div className="space-y-2.5">
                {d.education.map((e, i) => (
                  <div key={i} data-entry className="flex items-baseline justify-between gap-4">
                    <div>
                      <p className={`text-[13px] font-semibold ${NAVY}`}>{e.institution}</p>
                      {(e.degree || e.gpa) && (
                        <p className="text-[12.5px] italic text-[#4a4e5c]">{[e.degree, e.gpa && `GPA ${e.gpa}`].filter(Boolean).join(', ')}</p>
                      )}
                    </div>
                    <span className="whitespace-nowrap font-sans text-[10.5px] text-[#5d6171]">{e.period}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {skills.length > 0 && (
            <section>
              <Heading>Core competencies</Heading>
              <ul className="grid grid-cols-3 gap-x-6 gap-y-1">
                {skills.map((s, i) => (
                  <li key={i} className="text-[12px] leading-normal">{s}</li>
                ))}
              </ul>
            </section>
          )}

          {((d?.certifications?.length ?? 0) > 0 || d?.awards?.length > 0) && (
            <section>
              <Heading>Certifications &amp; awards</Heading>
              <ul className="space-y-1 text-[12.5px]">
                {d.certifications?.map((x, i) => (
                  <li key={`c${i}`} data-entry>{x.title}{[x.issuer, x.year].filter(Boolean).length > 0 && <span className="text-[#5d6171]">, {[x.issuer, x.year].filter(Boolean).join(' ')}</span>}</li>
                ))}
                {d.awards?.map((x, i) => (
                  <li key={`a${i}`} data-entry>{x.title}{x.year && <span className="text-[#5d6171]">, {x.year}</span>}</li>
                ))}
              </ul>
            </section>
          )}

          {d?.languages?.length > 0 && (
            <section>
              <Heading>Languages</Heading>
              <p className="text-[12.5px]">{d.languages.map((l) => `${l.name} (${l.level})`).join('   ·   ')}</p>
            </section>
          )}
        </div>
      </div>
    </div>
  );
});
ExecutiveCv.displayName = 'ExecutiveCv';
export default ExecutiveCv;
