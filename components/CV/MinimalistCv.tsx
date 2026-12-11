import React, { forwardRef } from 'react';
import { CvData } from '../../types/CvData';
import { contactItems } from '@/lib/cv/format';

/**
 * Minimalist CV — pure single-column, no icons, generous whitespace.
 * The most ATS-safe layout: linear reading order and plain-text contact line.
 */

const Heading = ({ children }: { children: React.ReactNode }) => (
  <h3 className="text-[12px] font-semibold uppercase tracking-wide text-gray-500 mb-3">
    {children}
  </h3>
);

const MinimalistCv = forwardRef<HTMLDivElement, { cvData: CvData }>(
  ({ cvData }, ref) => {
    const data = cvData;
    const p = data?.profile;

    const contactList = contactItems(data, ['phone', 'email', 'address', 'linkedin', 'github', 'portfolio', 'website']);

    return (
      <div
        ref={ref}
        className="w-[210mm] bg-white mx-auto shadow-lg font-sans text-gray-800"
      >
        <div className="px-14 py-14">
          {/* Header */}
          <header className="text-center pb-6 border-b border-gray-300">
            <h1 className="text-[36px] leading-none font-light tracking-[0.04em] text-gray-900">
              {p?.firstName}{' '}
              <span className="font-semibold">{p?.lastName}</span>
            </h1>
            <p className="mt-2.5 text-[14px] uppercase tracking-[0.08em] text-gray-500">
              {p?.jobTitle}
            </p>
            {contactList.length > 0 && (
              <p className="mt-4 text-[11.5px] text-gray-600">
                {contactList.join('   ·   ')}
              </p>
            )}
          </header>

          <div className="mt-9 space-y-8">
            {/* Summary */}
            {p?.about && (
              <section>
                <Heading>Profile</Heading>
                <p className="text-[12.5px] leading-[1.8] text-gray-700">
                  {p.about}
                </p>
              </section>
            )}

            {/* Experience */}
            {data?.experience?.length > 0 && (
              <section>
                <Heading>Experience</Heading>
                <div className="space-y-5">
                  {data.experience.map((exp, index) => (
                    <div key={index}>
                      <div className="flex justify-between items-baseline gap-4">
                        <h4 className="text-[13.5px] font-semibold text-gray-900">
                          {exp?.title}
                        </h4>
                        <span className="text-[11.5px] text-gray-500 whitespace-nowrap">
                          {exp?.period}
                        </span>
                      </div>
                      <p className="text-[12.5px] italic text-gray-600">
                        {exp?.company}
                      </p>
                      {exp?.achievements?.length > 0 && (
                        <ul className="mt-1.5 space-y-1">
                          {exp.achievements.map((achievement, i) => (
                            <li
                              key={i}
                              className="text-[12.5px] leading-relaxed text-gray-700 pl-4 relative"
                            >
                              <span className="absolute left-0 top-0 text-gray-400">
                                –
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
                <Heading>Projects</Heading>
                <div className="space-y-4">
                  {data.projects.map((project, index) => (
                    <div key={index}>
                      <div className="flex justify-between items-baseline gap-4">
                        <h4 className="text-[13px] font-semibold text-gray-900">
                          {project?.title}
                        </h4>
                        <span className="text-[11.5px] text-gray-500 whitespace-nowrap">
                          {project?.period}
                        </span>
                      </div>
                      {project?.description && (
                        <p className="text-[12.5px] leading-relaxed text-gray-700 mt-0.5">
                          {project.description}
                        </p>
                      )}
                      {project?.technologies?.length > 0 && (
                        <p className="text-[11.5px] text-gray-500 mt-1">
                          {project.technologies.join(' · ')}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Skills */}
            {(data?.hardSkills?.length > 0 || data?.softSkills?.length > 0) && (
              <section>
                <Heading>Skills</Heading>
                <div className="space-y-1.5 text-[12.5px] text-gray-700">
                  {data?.hardSkills?.length > 0 && (
                    <p>{data.hardSkills.join('   ·   ')}</p>
                  )}
                  {data?.softSkills?.length > 0 && (
                    <p className="text-gray-600">
                      {data.softSkills.join('   ·   ')}
                    </p>
                  )}
                </div>
              </section>
            )}

            {/* Education */}
            {data?.education?.length > 0 && (
              <section>
                <Heading>Education</Heading>
                <div className="space-y-3">
                  {data.education.map((edu, index) => (
                    <div
                      key={index}
                      className="flex justify-between items-baseline gap-4"
                    >
                      <div>
                        {edu?.degree && (
                          <p className="text-[13px] font-semibold text-gray-900">
                            {edu.degree}
                          </p>
                        )}
                        <p className="text-[12.5px] italic text-gray-600">
                          {edu?.institution}
                        </p>
                        {edu?.gpa && (
                          <p className="text-[11.5px] text-gray-500">
                            GPA: {edu.gpa}
                          </p>
                        )}
                      </div>
                      <span className="text-[11.5px] text-gray-500 whitespace-nowrap">
                        {edu?.period}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Languages */}
            {data?.languages?.length > 0 && (
              <section>
                <Heading>Languages</Heading>
                <p className="text-[12.5px] text-gray-700">
                  {data.languages
                    .map((lang) => `${lang.name} (${lang.level})`)
                    .join('   ·   ')}
                </p>
              </section>
            )}
          </div>
        </div>
      </div>
    );
  },
);

MinimalistCv.displayName = 'MinimalistCv';

export default MinimalistCv;
