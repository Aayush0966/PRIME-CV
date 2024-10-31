import React, { forwardRef } from 'react';
import Image from 'next/image'
import cvData from './data/CvData';
import { useUser } from '@/lib/UserContext';


const CvTemplate2 = forwardRef<HTMLDivElement, {loadInitialData: boolean}>(
  ({loadInitialData}, ref) => {
    const { user } = useUser();
    const data = loadInitialData ? cvData : user;
    
    return (
      <div ref={ref} className="w-[210mm] h-full bg-[#f4f0f1] mx-auto shadow-lg">
        <div className="flex bg-white border border-gray-200 h-full">
          {/* Left Column - Fixed width */}
          <div className="w-[300px] border-r border-gray-200 p-6 bg-white">
            {/* Profile Image */}
            <div className="mb-8">
              {data?.profile?.imageUrl  && (
                <Image 
                  src={data.profile.imageUrl}
                  alt="Profile"
                  width={300}
                  height={300}
                  className="w-full h-[300px] object-cover border border-gray-200 rounded-lg shadow-sm"
                />
              )}
            </div>

            {/* Contact Info */}
            <div className="space-y-2 mb-8 text-gray-700">
              <div className="flex items-center gap-2 text-sm p-1 rounded">
                <span className="w-5">📱</span>
                <span>{data?.contact?.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-sm p-1 rounded">
                <span className="w-5">✉️</span>
                <span>{data?.contact?.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm p-1 rounded">
                <span className="w-5">📍</span>
                <span>{data?.contact?.address}</span>
              </div>
            </div>

            {/* Education */}
            <div className="mb-8">
              <h2 className="text-[15px] font-semibold mb-3 flex items-center gap-2">
                <span>🎓</span>Education
              </h2>
              <div className="space-y-3">
                {data?.education?.map((edu, index) => (
                  <div key={index} className="p-2 rounded">
                    <h3 className="text-sm font-medium text-gray-800">{edu.degree}</h3>
                    <p className="text-sm text-gray-600">{edu.institution}</p>
                    <p className="text-sm text-gray-600">{edu.period}</p>
                    {edu.gpa && <p className="text-sm text-gray-600">GPA: {edu.gpa}</p>}
                  </div>
                ))}
              </div>
            </div>

            {/* Skills */}
            <div className="mb-8">
              <h2 className="text-[15px] font-semibold mb-3 flex items-center gap-2">
                <span>⚡</span>Skills
              </h2>
              <div className="flex flex-wrap gap-2">
                {data?.skills?.map((skill, index) => (
                  <span key={index} className="text-sm bg-gray-100 text-gray-700 px-2 py-1 rounded">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Languages */}
            <div>
              <h2 className="text-[15px] font-semibold mb-3 flex items-center gap-2">
                <span>🌐</span>Languages
              </h2>
              <div className="space-y-2">
                {data?.languages?.map((lang, index) => (
                  <div key={index} className="flex justify-between text-sm text-gray-700">
                    <span>{lang.name}</span>
                    <span className="text-gray-500">{lang.level}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="flex-1">
            {/* Header */}
            <div className="bg-[#f4f0f1] p-6 border-b border-gray-200">
              <h1 className="text-2xl font-bold tracking-wide mb-1">
                {`${data?.profile?.firstName} ${data?.profile?.lastName}`}
              </h1>
              <p className="text-sm text-gray-600">{data?.profile?.jobTitle}</p>
            </div>

            {/* Content area */}
            <div className="p-6 space-y-6">
              {/* Profile */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-gray-600">👤</span>
                  <h2 className="text-[15px] font-semibold">Profile</h2>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{data?.profile?.about}</p>
              </div>

              {/* Projects - New Section */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-gray-600">🚀</span>
                  <h2 className="text-[15px] font-semibold">Projects</h2>
                </div>
                <div className="space-y-4">
                  {data?.projects?.map((project, index) => (
                    <div key={index} className="p-4 border border-gray-100 rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-sm font-medium text-gray-800">{project.title}</h3>
                        <span className="text-xs text-gray-500">{project.period}</span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{project.description}</p>
                      <div className="flex flex-wrap gap-2 mb-2">
                        {project.technologies?.map((tech, i) => (
                          <span key={i} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="flex gap-4 text-sm">
                        <span className="text-gray-600">{project.projectUrl}</span>
                        <span className="text-gray-600">{project.githubUrl}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Work Experience */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-gray-600">💼</span>
                  <h2 className="text-[15px] font-semibold">Work Experience</h2>
                </div>
                <div className="space-y-4">
                  {data?.experience?.map((exp, index) => (
                    <div key={index} className="relative pl-4 p-3 rounded">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-sm font-medium text-gray-800">{exp.title}</h3>
                          <p className="text-sm text-gray-600">{exp.company}</p>
                        </div>
                        <span className="text-sm text-gray-600">{exp.period}</span>
                      </div>
                      <ul className="mt-2 text-sm text-gray-600 list-disc pl-4">
                        {exp.achievements?.map((achievement, i) => (
                          <li key={i}>{achievement}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* References */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-gray-600">👥</span>
                  <h2 className="text-[15px] font-semibold">References</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {data?.references?.map((ref, index) => (
                    <div key={index} className="p-3 rounded">
                      <h3 className="text-sm font-medium text-gray-800">{ref.name}</h3>
                      <p className="text-sm text-gray-600">{ref.position}</p>
                      <p className="text-sm text-gray-600">Phone: {ref.phone}</p>
                      <p className="text-sm text-gray-600">Email: {ref.email}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
);

CvTemplate2.displayName = 'CvTemplate2';

export default CvTemplate2;