import React, { forwardRef } from 'react';
import { CvData } from '../../types/CvData';
import { contactItems } from '@/lib/cv/format';

/**
 * Creative CV — bold gradient banner with a refined two-column body.
 * Keeps a distinctive look while preserving ATS-friendly real text and a
 * logical reading order. The tinted sidebar stretches via flex `items-stretch`.
 */

const MainTitle = ({ children }: { children: React.ReactNode }) => (
  <h3 className="text-[15px] font-bold text-gray-900 mb-3 flex items-center gap-3">
    <span className="w-6 h-[3px] rounded-full bg-purple-600" />
    {children}
  </h3>
);

const SideTitle = ({ children }: { children: React.ReactNode }) => (
  <h3 className="text-[12px] font-bold uppercase text-purple-700 mb-3">
    {children}
  </h3>
);

const CreativeCv = forwardRef<HTMLDivElement, { cvData: CvData }>(
  ({ cvData }, ref) => {
    const data = cvData;
    const p = data?.profile;
    const initials = `${p?.firstName?.[0] ?? ''}${p?.lastName?.[0] ?? ''}`;

    return (
      <div
        ref={ref}
        className="w-[210mm] bg-white mx-auto shadow-lg font-sans text-gray-800"
      >
        <div aria-hidden className="cv-page-bg cv-page-bg-creative" />
        {/* Gradient banner */}
        <header className="cv-above-bg bg-linear-to-r from-indigo-700 via-purple-700 to-fuchsia-600 text-white px-12 py-10">
          <div className="flex items-center gap-6">
            <div className="w-[78px] h-[78px] rounded-full bg-white/15 ring-2 ring-white/40 flex items-center justify-center text-[28px] font-bold tracking-wide shrink-0">
              {initials || '·'}
            </div>
            <div>
              <h1 className="text-[36px] leading-none font-extrabold tracking-tight">
                {p?.firstName} {p?.lastName}
              </h1>
              <p className="mt-2 text-[15px] font-light tracking-[0.04em] uppercase text-white/90">
                {p?.jobTitle}
              </p>
            </div>
          </div>

          {contactItems(data).length > 0 && (
            <p className="mt-5 text-[11.5px] text-white/90 flex flex-wrap gap-x-2 gap-y-1">
              {contactItems(data, ['phone', 'email', 'address', 'linkedin', 'github', 'portfolio', 'website'])
                .map((item, i) => (
                  <span key={i} className="inline-flex items-center gap-2">
                    {i > 0 && <span className="text-white/40">|</span>}
                    <span>{item}</span>
                  </span>
                ))}
            </p>
          )}
        </header>

        {/* Body */}
        <div className="cv-above-bg flex items-stretch">
          {/* Main */}
          <main className="flex-1 px-10 py-9 space-y-7">
            {p?.about && (
              <section>
                <MainTitle>Profile</MainTitle>
                <p className="text-[12.5px] leading-relaxed text-gray-700">
                  {p.about}
                </p>
              </section>
            )}

            {p?.philosophy && (
              <section>
                <MainTitle>Philosophy</MainTitle>
                <p className="text-[12.5px] leading-relaxed text-gray-700 border-l-2 border-purple-300 pl-4 italic">
                  {p.philosophy}
                </p>
              </section>
            )}

            {data?.experience?.length > 0 && (
              <section>
                <MainTitle>Experience</MainTitle>
                <div className="space-y-5">
                  {data.experience.map((exp, index) => (
                    <div key={index}>
                      <div className="flex justify-between items-baseline gap-4">
                        <h4 className="text-[13.5px] font-bold text-gray-900">
                          {exp?.title}
                        </h4>
                        <span className="text-[11px] text-gray-500 whitespace-nowrap">
                          {exp?.period}
                        </span>
                      </div>
                      <p className="text-[12px] font-semibold text-purple-700">
                        {exp?.company}
                      </p>
                      {exp?.achievements?.length > 0 && (
                        <ul className="mt-1.5 space-y-1">
                          {exp.achievements.map((achievement, i) => (
                            <li
                              key={i}
                              className="text-[12px] leading-relaxed text-gray-700 pl-4 relative"
                            >
                              <span className="absolute left-0 top-0 text-purple-500">
                                •
                              </span>
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {data?.projects?.length > 0 && (
              <section>
                <MainTitle>Selected Work</MainTitle>
                <div className="space-y-4">
                  {data.projects.map((project, index) => (
                    <div
                      key={index}
                      className="border-l-2 border-fuchsia-400 pl-4"
                    >
                      <div className="flex justify-between items-baseline gap-4">
                        <h4 className="text-[13px] font-bold text-gray-900">
                          {project?.title}
                        </h4>
                        <span className="text-[11px] text-gray-500 whitespace-nowrap">
                          {project?.period}
                        </span>
                      </div>
                      {project?.description && (
                        <p className="text-[12px] leading-relaxed text-gray-700 mt-0.5">
                          {project.description}
                        </p>
                      )}
                      {project?.technologies?.length > 0 && (
                        <p className="text-[11px] text-gray-600 mt-1">
                          {project.technologies.join(' · ')}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}
          </main>

          {/* Sidebar */}
          <aside className="w-[35%] bg-purple-50 px-7 py-9 space-y-7">
            {data?.softSkills?.length > 0 && (
              <section>
                <SideTitle>Core Strengths</SideTitle>
                <ul className="space-y-1.5 text-[12px] text-gray-700">
                  {data.softSkills.map((skill, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {data?.hardSkills?.length > 0 && (
              <section>
                <SideTitle>Tools &amp; Software</SideTitle>
                <div className="flex flex-wrap gap-1.5">
                  {data.hardSkills.map((skill, i) => (
                    <span
                      key={i}
                      className="text-[11px] bg-white text-purple-700 border border-purple-200 px-2 py-0.5 rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {data?.education?.length > 0 && (
              <section>
                <SideTitle>Education</SideTitle>
                <ul className="space-y-3 text-[11.5px]">
                  {data.education.map((edu, i) => (
                    <li key={i}>
                      {edu?.degree && (
                        <p className="font-semibold text-gray-900">
                          {edu.degree}
                        </p>
                      )}
                      <p className="text-gray-700">{edu?.institution}</p>
                      <p className="text-gray-500">{edu?.period}</p>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {data?.languages?.length > 0 && (
              <section>
                <SideTitle>Languages</SideTitle>
                <ul className="space-y-1.5 text-[11.5px] text-gray-700">
                  {data.languages.map((lang, i) => (
                    <li key={i} className="flex justify-between">
                      <span>{lang.name}</span>
                      <span className="text-gray-500">{lang.level}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {data?.awards?.length > 0 && (
              <section>
                <SideTitle>Awards</SideTitle>
                <ul className="space-y-2 text-[11.5px] text-gray-700">
                  {data.awards.map((award, i) => (
                    <li key={i}>
                      <span className="font-semibold text-gray-900">
                        {award.title}
                      </span>
                      {award.year && (
                        <span className="text-gray-500"> · {award.year}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </aside>
        </div>
      </div>
    );
  },
);

CreativeCv.displayName = 'CreativeCv';

export default CreativeCv;
