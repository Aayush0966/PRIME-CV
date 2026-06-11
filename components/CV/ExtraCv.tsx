import React, { forwardRef } from 'react';
import Image from 'next/image';
import { CvData } from '@/types/CvData';

/**
 * Formal Curriculum Vitae — a structured, traditional biodata layout.
 * Refined typography and clean tables; uses real CV data throughout.
 * Single continuous page, ATS-friendly (plain text, standard section labels).
 */

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-[14px] font-bold uppercase text-gray-900 pb-1.5 mb-3 border-b-2 border-gray-800">
    {children}
  </h2>
);

const ExtraCv = forwardRef<HTMLDivElement, { cvData: CvData }>((props, ref) => {
  const { cvData } = props;
  const p = cvData?.profile;
  const c = cvData?.contact;

  const fullName = `${p?.firstName ?? ''} ${p?.lastName ?? ''}`.trim();

  const personalDetails = [
    { label: 'Full Name', value: fullName },
    { label: 'Date of Birth', value: p?.dateOfBirth },
    { label: 'Gender', value: p?.gender },
    { label: 'Marital Status', value: p?.maritalStatus },
    { label: 'Religion', value: p?.religion },
    {
      label: 'Languages Known',
      value: cvData?.languages?.map((lang) => lang.name).join(', '),
    },
    { label: 'Address', value: c?.address },
    { label: 'Passport No.', value: p?.passportNo },
    { label: 'Date of Issue', value: p?.passportIssueDate },
    { label: 'Date of Expiry', value: p?.passportExpiryDate },
  ].filter((detail) => detail.value);

  const strengths = [
    ...(cvData?.hardSkills ?? []),
    ...(cvData?.softSkills ?? []),
  ];

  return (
    <div
      ref={ref}
      className="w-[210mm] bg-white mx-auto shadow-lg font-sans text-gray-800"
    >
      <div className="px-12 py-11 space-y-8">
        {/* Header */}
        <header className="flex justify-between items-start gap-8 pb-6 border-b-4 border-gray-900">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-gray-500">
              Curriculum Vitae
            </p>
            <h1 className="mt-1 text-[30px] leading-tight font-extrabold text-gray-900">
              {fullName}
            </h1>
            <p className="text-[14px] font-medium text-gray-600">
              {p?.jobTitle}
            </p>
            <div className="mt-3 space-y-0.5 text-[12px] text-gray-700">
              {c?.email && (
                <p>
                  <span className="font-semibold">Email: </span>
                  {c.email}
                </p>
              )}
              {c?.phone && (
                <p>
                  <span className="font-semibold">Phone: </span>
                  {c.phone}
                </p>
              )}
              {c?.address && (
                <p>
                  <span className="font-semibold">Address: </span>
                  {c.address}
                </p>
              )}
            </div>
          </div>
          {p?.imageUrl && (
            <div className="w-[112px] h-[140px] border border-gray-300 overflow-hidden shrink-0">
              <Image
                src={p.imageUrl}
                alt={fullName || 'Profile'}
                width={112}
                height={140}
                className="w-full h-full object-cover object-center"
              />
            </div>
          )}
        </header>

        {/* Career Objective */}
        {p?.about && (
          <section>
            <SectionTitle>Career Objective</SectionTitle>
            <p className="text-[12.5px] leading-relaxed text-gray-700">
              {p.about}
            </p>
          </section>
        )}

        {/* Work Experience */}
        {cvData?.experience?.length > 0 && (
          <section>
            <SectionTitle>Work Experience</SectionTitle>
            <div className="space-y-5">
              {cvData.experience.map((job, index) => (
                <div key={index}>
                  <div className="flex justify-between items-baseline gap-4">
                    <h3 className="text-[13.5px] font-bold text-gray-900">
                      {job?.company}
                    </h3>
                    <span className="text-[11.5px] text-gray-500 whitespace-nowrap">
                      {job?.period}
                    </span>
                  </div>
                  <p className="text-[12.5px] font-medium text-gray-600">
                    {job?.title}
                  </p>
                  {job?.achievements?.length > 0 && (
                    <ul className="mt-1.5 space-y-1">
                      {job.achievements.map((achievement, idx) => (
                        <li
                          key={idx}
                          className="text-[12.5px] leading-relaxed text-gray-700 pl-4 relative"
                        >
                          <span className="absolute left-0 top-0 text-gray-400">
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

        {/* Professional Strengths */}
        {strengths.length > 0 && (
          <section>
            <SectionTitle>Professional Strengths</SectionTitle>
            <ul className="grid grid-cols-2 gap-x-8 gap-y-1.5">
              {strengths.map((strength, index) => (
                <li
                  key={index}
                  className="text-[12.5px] text-gray-700 pl-4 relative"
                >
                  <span className="absolute left-0 top-0 text-gray-400">•</span>
                  {strength}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Academic Qualification */}
        {cvData?.education?.length > 0 && (
          <section>
            <SectionTitle>Academic Qualification</SectionTitle>
            <table className="w-full border-collapse text-[12px]">
              <thead>
                <tr className="bg-gray-100 text-left">
                  <th className="border border-gray-300 px-3 py-2 font-semibold text-gray-800">
                    Year
                  </th>
                  <th className="border border-gray-300 px-3 py-2 font-semibold text-gray-800">
                    Institution
                  </th>
                  <th className="border border-gray-300 px-3 py-2 font-semibold text-gray-800">
                    Degree
                  </th>
                  <th className="border border-gray-300 px-3 py-2 font-semibold text-gray-800">
                    GPA
                  </th>
                </tr>
              </thead>
              <tbody>
                {cvData.education.map((edu, index) => (
                  <tr key={index}>
                    <td className="border border-gray-300 px-3 py-2 text-gray-700">
                      {edu?.period || '-'}
                    </td>
                    <td className="border border-gray-300 px-3 py-2 text-gray-700">
                      {edu?.institution || '-'}
                    </td>
                    <td className="border border-gray-300 px-3 py-2 text-gray-700">
                      {edu?.degree || '-'}
                    </td>
                    <td className="border border-gray-300 px-3 py-2 text-gray-700">
                      {edu?.gpa || '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        {/* Languages */}
        {cvData?.languages?.length > 0 && (
          <section>
            <SectionTitle>Languages</SectionTitle>
            <table className="w-full border-collapse text-[12px]">
              <thead>
                <tr className="bg-gray-100 text-left">
                  <th className="border border-gray-300 px-3 py-2 font-semibold text-gray-800">
                    Language
                  </th>
                  <th className="border border-gray-300 px-3 py-2 font-semibold text-gray-800">
                    Proficiency
                  </th>
                </tr>
              </thead>
              <tbody>
                {cvData.languages.map((lang, index) => (
                  <tr key={index}>
                    <td className="border border-gray-300 px-3 py-2 text-gray-700">
                      {lang?.name}
                    </td>
                    <td className="border border-gray-300 px-3 py-2 text-gray-700">
                      {lang?.level}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        {/* Personal Details */}
        {personalDetails.length > 0 && (
          <section>
            <SectionTitle>Personal Details</SectionTitle>
            <div className="space-y-1.5">
              {personalDetails.map((detail, index) => (
                <div key={index} className="flex text-[12.5px]">
                  <span className="w-44 font-semibold text-gray-800 shrink-0">
                    {detail.label}
                  </span>
                  <span className="text-gray-700">: {detail.value}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Declaration */}
        <section className="pt-2">
          <p className="text-[12px] leading-relaxed text-gray-700">
            I hereby declare that the above information is true and correct to
            the best of my knowledge and belief.
          </p>
          <div className="mt-6 flex justify-end">
            <div className="text-center">
              <div className="w-48 border-t border-gray-400 pt-1" />
              <p className="text-[12.5px] font-semibold text-gray-800">
                {fullName}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
});

ExtraCv.displayName = 'ExtraCv';

export default ExtraCv;
