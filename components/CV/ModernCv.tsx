
import React, { forwardRef } from 'react';
import Image from 'next/image';
import { CvData } from '../../types/CvData';

const ModernCv = forwardRef<HTMLDivElement, { cvData: CvData }>(
  ({ cvData }, ref) => {
    const data =  cvData;

    return (
      <div ref={ref} className="w-[210mm] h-full bg-[#f3f3f3] mx-auto shadow-lg text-gray-800">
        <div className="flex h-full bg-white border border-gray-200">
          {/* Left Column - Sidebar with Profile & Contact Info */}
          <div className="w-[260px] border-r border-gray-200 p-6 bg-gray-100">
            {/* Profile Image */}
            <div className="mb-6">
              {data?.profile?.imageUrl && (
                <Image
                  src={data.profile.imageUrl}
                  alt="Profile"
                  width={200}
                  height={200}
                  className="w-full h-[200px] object-cover rounded-full shadow-sm"
                />
              )}
            </div>

            {/* Contact Information */}
            <div className="space-y-2 text-gray-700">
              <h2 className="text-xl font-semibold mb-3">Contact Information</h2>
              <div className="flex items-center gap-2 text-sm">
                <span>📞</span>
                <span>{data?.contact?.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span>📧</span>
                <span>{data?.contact?.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span>📍</span>
                <span>{data?.contact?.address}</span>
              </div>
            </div>

            {/* Skills */}
            <div className="mt-8">
              <h2 className="text-xl font-semibold mb-3">Skills</h2>
              <div className="flex flex-wrap gap-2 text-sm">
                {data?.softSkills?.map((skill, index) => (
                  <span key={index} className="bg-gray-200 text-gray-800 px-2 py-1 rounded">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Languages */}
            <div className="mt-8">
              <h2 className="text-xl font-semibold mb-3">Languages</h2>
              <div className="space-y-2 text-sm">
                {data?.languages?.map((lang, index) => (
                  <div key={index} className="flex justify-between">
                    <span>{lang.name}</span>
                    <span className="text-gray-600">{lang.level}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Main Content */}
          <div className="flex-1 p-8">
            {/* Profile Header */}
            <div className="mb-6">
              <h1 className="text-2xl font-bold">
                {data?.profile?.firstName} {data?.profile?.lastName}
              </h1>
              <p className="text-lg text-gray-500">{data?.profile?.jobTitle}</p>
            </div>

            {/* About Section */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-3">About Me</h2>
              <p className="text-sm text-gray-600">{data?.profile?.about}</p>
            </div>

            {/* Work Experience */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-3">Work Experience</h2>
              <div className="space-y-6">
                {data?.experience?.map((exp, index) => (
                  <div key={index} className="border-b border-gray-200 pb-4">
                    <div className="flex justify-between">
                      <div>
                        <h3 className="text-lg font-medium">{exp.title}</h3>
                        <p className="text-sm text-gray-500">{exp.company}</p>
                      </div>
                      <span className="text-sm text-gray-400">{exp.period}</span>
                    </div>
                    <ul className="list-disc mt-2 ml-5 text-gray-600 text-sm">
                      {exp.achievements?.map((achievement, i) => (
                        <li key={i}>{achievement}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-3">Education</h2>
              <div className="space-y-4">
                {data?.education?.map((edu, index) => (
                  <div key={index} className="pb-4 border-b border-gray-200">
                    <h3 className="text-lg font-medium">{edu.degree}</h3>
                    <p className="text-sm text-gray-500">{edu.institution}</p>
                    <span className="text-sm text-gray-400">{edu.period}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
);

ModernCv.displayName = 'ModernCv';

export default ModernCv;
