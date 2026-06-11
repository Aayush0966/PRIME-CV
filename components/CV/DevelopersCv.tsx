import React, { forwardRef } from 'react';
import { CvData } from '../../types/CvData';

/**
 * Developer / Technical CV — single-column, ATS-first layout.
 * Clean typographic hierarchy, indigo accent, fully selectable text.
 */

const ACCENT = 'text-indigo-700';
const RULE = 'border-b border-gray-200';

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h3
    className={`text-[13px] font-bold uppercase text-gray-900 pb-1.5 mb-3 ${RULE}`}
  >
    {children}
  </h3>
);

const DevelopersCv = forwardRef<HTMLDivElement, { cvData: CvData }>(
  ({ cvData }, ref) => {
    const data = cvData;
    const p = data?.profile;
    const c = data?.contact;

    const contactItems = [c?.email, c?.phone, c?.address, c?.linkedin].filter(
      Boolean,
    );

    return (
      <div
        ref={ref}
        className="w-[210mm] bg-white mx-auto shadow-lg font-sans text-gray-800"
      >
        <div className="px-12 py-11">
          {/* Header */}
          <header className="pb-5 border-b-2 border-gray-900">
            <h1 className="text-[34px] leading-none font-extrabold tracking-tight text-gray-900">
              {p?.firstName} {p?.lastName}
            </h1>
            <p className={`mt-2 text-[16px] font-semibold ${ACCENT}`}>
              {p?.jobTitle}
            </p>
            {contactItems.length > 0 && (
              <p className="mt-3 text-[12px] text-gray-600 flex flex-wrap gap-x-2 gap-y-1">
                {contactItems.map((item, i) => (
                  <span key={i} className="inline-flex items-center gap-2">
                    {i > 0 && <span className="text-gray-300">|</span>}
                    <span>{item}</span>
                  </span>
                ))}
              </p>
            )}
          </header>

          <div className="mt-7 space-y-7">
            {/* Summary */}
            {p?.about && (
              <section>
                <SectionTitle>Summary</SectionTitle>
                <p className="text-[12.5px] leading-relaxed text-gray-700">
                  {p.about}
                </p>
              </section>
            )}

            {/* Skills */}
            {(data?.hardSkills?.length > 0 || data?.softSkills?.length > 0) && (
              <section>
                <SectionTitle>Skills</SectionTitle>
                <div className="space-y-2 text-[12.5px]">
                  {data?.hardSkills?.length > 0 && (
                    <p className="text-gray-700">
                      <span className="font-semibold text-gray-900">
                        Technical:{' '}
                      </span>
                      {data.hardSkills.join(' · ')}
                    </p>
                  )}
                  {data?.softSkills?.length > 0 && (
                    <p className="text-gray-700">
                      <span className="font-semibold text-gray-900">
                        Professional:{' '}
                      </span>
                      {data.softSkills.join(' · ')}
                    </p>
                  )}
                </div>
              </section>
            )}

            {/* Experience */}
            {data?.experience?.length > 0 && (
              <section>
                <SectionTitle>Professional Experience</SectionTitle>
                <div className="space-y-5">
                  {data.experience.map((exp, index) => (
                    <div key={index}>
                      <div className="flex justify-between items-baseline gap-4">
                        <h4 className="text-[14px] font-bold text-gray-900">
                          {exp?.title}
                        </h4>
                        <span className="text-[11.5px] text-gray-500 whitespace-nowrap">
                          {exp?.period}
                        </span>
                      </div>
                      <p className={`text-[12.5px] font-medium ${ACCENT}`}>
                        {exp?.company}
                      </p>
                      {exp?.achievements?.length > 0 && (
                        <ul className="mt-1.5 space-y-1">
                          {exp.achievements.map((achievement, i) => (
                            <li
                              key={i}
                              className="text-[12.5px] leading-relaxed text-gray-700 pl-4 relative"
                            >
                              <span className="absolute left-0 top-0 text-indigo-600">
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
                <SectionTitle>Projects</SectionTitle>
                <div className="space-y-4">
                  {data.projects.map((project, index) => (
                    <div key={index}>
                      <div className="flex justify-between items-baseline gap-4">
                        <h4 className="text-[13.5px] font-bold text-gray-900">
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
                        <p className="text-[11.5px] text-gray-600 mt-1">
                          <span className="font-semibold text-gray-800">
                            Stack:{' '}
                          </span>
                          {project.technologies.join(', ')}
                        </p>
                      )}
                      {(project?.githubUrl || project?.projectUrl) && (
                        <p className="text-[11.5px] text-gray-600 mt-0.5">
                          {[project?.projectUrl, project?.githubUrl]
                            .filter(Boolean)
                            .join('  ·  ')}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Education */}
            {data?.education?.length > 0 && (
              <section>
                <SectionTitle>Education</SectionTitle>
                <div className="space-y-3">
                  {data.education.map((edu, index) => (
                    <div
                      key={index}
                      className="flex justify-between items-baseline gap-4"
                    >
                      <div>
                        {edu?.degree && (
                          <p className="text-[13px] font-bold text-gray-900">
                            {edu.degree}
                          </p>
                        )}
                        <p className={`text-[12.5px] font-medium ${ACCENT}`}>
                          {edu?.institution}
                        </p>
                        {edu?.gpa && (
                          <p className="text-[11.5px] text-gray-600">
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
                <SectionTitle>Languages</SectionTitle>
                <p className="text-[12.5px] text-gray-700">
                  {data.languages
                    .map((lang) => `${lang.name} (${lang.level})`)
                    .join('  ·  ')}
                </p>
              </section>
            )}
          </div>
        </div>
      </div>
    );
  },
);

DevelopersCv.displayName = 'DevelopersCv';

export default DevelopersCv;
