import React, { forwardRef } from 'react';
import Image from 'next/image';
import { Mail, Phone, MapPin, Linkedin } from 'lucide-react';
import { CvData } from '../../types/CvData';

/**
 * Modern Professional CV — two-column with a navy sidebar.
 * The sidebar stretches to full document height via flex `items-stretch`,
 * so background color fills cleanly on the single-page PDF export.
 * ATS-friendly: real text contact details, standard headings, logical order.
 */

const SidebarTitle = ({ children }: { children: React.ReactNode }) => (
  <h3 className="text-[12px] font-bold uppercase text-white/90 pb-1.5 mb-3 border-b border-white/20">
    {children}
  </h3>
);

const MainTitle = ({ children }: { children: React.ReactNode }) => (
  <h3 className="text-[14px] font-bold uppercase text-slate-900 pb-1.5 mb-3 border-b-2 border-slate-800">
    {children}
  </h3>
);

const ModernCv = forwardRef<HTMLDivElement, { cvData: CvData }>(
  ({ cvData }, ref) => {
    const data = cvData;
    const p = data?.profile;
    const c = data?.contact;

    return (
      <div
        ref={ref}
        className="w-[210mm] bg-white mx-auto shadow-lg font-sans text-slate-800"
      >
        <div aria-hidden className="cv-page-bg cv-page-bg-modern" />
        <div className="cv-above-bg flex items-stretch">
          {/* Sidebar */}
          <aside className="w-[33%] bg-slate-800 text-white px-7 py-9">
            {p?.imageUrl && (
              <div className="mb-7 flex justify-center">
                <Image
                  src={p.imageUrl}
                  alt={`${p?.firstName ?? ''} ${p?.lastName ?? ''}`}
                  width={150}
                  height={150}
                  className="w-[130px] h-[130px] object-cover rounded-full ring-2 ring-white/30"
                />
              </div>
            )}

            {/* Contact */}
            <section className="mb-8">
              <SidebarTitle>Contact</SidebarTitle>
              <ul className="space-y-2.5 text-[11.5px] text-white/85 wrap-break-word">
                {c?.phone && (
                  <li className="flex items-start gap-2.5">
                    <Phone size={13} className="mt-0.5 shrink-0 text-white/60" />
                    <span>{c.phone}</span>
                  </li>
                )}
                {c?.email && (
                  <li className="flex items-start gap-2.5">
                    <Mail size={13} className="mt-0.5 shrink-0 text-white/60" />
                    <span>{c.email}</span>
                  </li>
                )}
                {c?.address && (
                  <li className="flex items-start gap-2.5">
                    <MapPin size={13} className="mt-0.5 shrink-0 text-white/60" />
                    <span>{c.address}</span>
                  </li>
                )}
                {c?.linkedin && (
                  <li className="flex items-start gap-2.5">
                    <Linkedin
                      size={13}
                      className="mt-0.5 shrink-0 text-white/60"
                    />
                    <span>{c.linkedin}</span>
                  </li>
                )}
              </ul>
            </section>

            {/* Skills */}
            {data?.hardSkills?.length > 0 && (
              <section className="mb-8">
                <SidebarTitle>Skills</SidebarTitle>
                <ul className="space-y-1.5 text-[11.5px] text-white/85">
                  {data.hardSkills.map((skill, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-white/50" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Languages */}
            {data?.languages?.length > 0 && (
              <section className="mb-8">
                <SidebarTitle>Languages</SidebarTitle>
                <ul className="space-y-1.5 text-[11.5px] text-white/85">
                  {data.languages.map((lang, i) => (
                    <li key={i} className="flex justify-between">
                      <span>{lang.name}</span>
                      <span className="text-white/60">{lang.level}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Education */}
            {data?.education?.length > 0 && (
              <section>
                <SidebarTitle>Education</SidebarTitle>
                <ul className="space-y-4 text-[11.5px]">
                  {data.education.map((edu, i) => (
                    <li key={i}>
                      {edu?.degree && (
                        <p className="font-semibold text-white">{edu.degree}</p>
                      )}
                      <p className="text-white/80">{edu?.institution}</p>
                      <p className="text-white/55">{edu?.period}</p>
                      {edu?.gpa && (
                        <p className="text-white/55">GPA: {edu.gpa}</p>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </aside>

          {/* Main column */}
          <main className="flex-1 px-9 py-9">
            <header className="mb-7">
              <h1 className="text-[32px] leading-none font-extrabold tracking-tight text-slate-900">
                {p?.firstName}{' '}
                <span className="text-slate-500">{p?.lastName}</span>
              </h1>
              <p className="mt-2 text-[15px] font-semibold uppercase tracking-[0.04em] text-slate-600">
                {p?.jobTitle}
              </p>
            </header>

            {/* Profile */}
            {p?.about && (
              <section className="mb-7">
                <MainTitle>Profile</MainTitle>
                <p className="text-[12.5px] leading-relaxed text-slate-700">
                  {p.about}
                </p>
              </section>
            )}

            {/* Experience */}
            {data?.experience?.length > 0 && (
              <section className="mb-7">
                <MainTitle>Work Experience</MainTitle>
                <div className="space-y-5">
                  {data.experience.map((exp, index) => (
                    <div key={index}>
                      <div className="flex justify-between items-baseline gap-4">
                        <h4 className="text-[13.5px] font-bold text-slate-900">
                          {exp?.title}
                        </h4>
                        <span className="text-[11px] text-slate-500 whitespace-nowrap">
                          {exp?.period}
                        </span>
                      </div>
                      <p className="text-[12px] font-semibold text-slate-600">
                        {exp?.company}
                      </p>
                      {exp?.achievements?.length > 0 && (
                        <ul className="mt-1.5 space-y-1">
                          {exp.achievements.map((achievement, i) => (
                            <li
                              key={i}
                              className="text-[12px] leading-relaxed text-slate-700 pl-4 relative"
                            >
                              <span className="absolute left-0 top-0 text-slate-400">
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

            {/* Projects */}
            {data?.projects?.length > 0 && (
              <section>
                <MainTitle>Projects</MainTitle>
                <div className="space-y-4">
                  {data.projects.map((project, index) => (
                    <div key={index}>
                      <div className="flex justify-between items-baseline gap-4">
                        <h4 className="text-[13px] font-bold text-slate-900">
                          {project?.title}
                        </h4>
                        <span className="text-[11px] text-slate-500 whitespace-nowrap">
                          {project?.period}
                        </span>
                      </div>
                      {project?.description && (
                        <p className="text-[12px] leading-relaxed text-slate-700 mt-0.5">
                          {project.description}
                        </p>
                      )}
                      {project?.technologies?.length > 0 && (
                        <p className="text-[11px] text-slate-600 mt-1">
                          <span className="font-semibold text-slate-800">
                            Tools:{' '}
                          </span>
                          {project.technologies.join(', ')}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}
          </main>
        </div>
      </div>
    );
  },
);

ModernCv.displayName = 'ModernCv';

export default ModernCv;
