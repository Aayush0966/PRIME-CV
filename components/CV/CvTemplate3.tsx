import React, { forwardRef } from 'react';
import Image from 'next/image';
import { Calendar, Mail, Phone, MapPin, Globe, Linkedin, Github, Award, BookOpen, Briefcase, Code } from 'lucide-react';
import { useUser } from '@/lib/UserContext';
import cvData from './data/CvData';

const CvTemplate3 = forwardRef<HTMLDivElement, {loadInitialData: boolean}>(
  ({loadInitialData}, ref) => {
    const { user } = useUser();
    const data = loadInitialData ? cvData : user;

    return (
      <div ref={ref} className="w-[210mm] h-full font-inter bg-white mx-auto shadow-lg">
        <div className="flex h-full">
          {/* Left Column - Dark Section */}
          <div className="w-[380px] bg-slate-800 text-white p-8">
            {/* Profile Section */}
            <div className="mb-8">
              {data?.profile?.imageUrl && (
                <div className="w-32 h-32 mx-auto mb-4">
                  <Image 
                    src={data.profile.imageUrl}
                    alt="Profile"
                    width={228}
                    height={228}
                    className="rounded-md object-cover shadow-md"
                  />
                </div>
              )}
              <div className="text-center">
                <h1 className="text-2xl font-bold">
                  {`${data?.profile?.firstName} ${data?.profile?.lastName}`}
                </h1>
                <p className="text-gray-400 text-sm uppercase tracking-wider">
                  {data?.profile?.jobTitle}
                </p>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-6 mb-10">
              <h2 className="text-lg font-semibold text-gray-200 border-b border-gray-600 pb-2">
                Contact Information
              </h2>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-gray-300">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <span>{data?.contact?.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-300">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <span>{data?.contact?.email}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-300">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <span>{data?.contact?.address}</span>
                </div>
              </div>
            </div>

            {/* Skills */}
            <div className="mb-10">
              <h2 className="text-lg font-semibold text-gray-200 border-b border-gray-600 pb-2">
                Skills
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {data?.skills?.map((skill, index) => (
                  <span key={index} className="text-sm bg-slate-700 text-gray-300 px-3 py-1 rounded">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Languages */}
            <div>
              <h2 className="text-lg font-semibold text-gray-200 border-b border-gray-600 pb-2">
                Languages
              </h2>
              <div className="grid grid-cols-2 gap-3 mt-4">
                {data?.languages?.map((item, index) => (
                  <div key={index} className="bg-slate-700 p-3 rounded">
                    <div className="text-sm">{item.name}</div>
                    <div className="text-xs text-gray-400">{item.level}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="w-[470px] bg-white">
            {/* Professional Summary */}
            <div className="p-8 border-b">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Professional Summary</h2>
              <p className="text-gray-600">{data?.profile?.about}</p>
            </div>

            {/* Main Content */}
            <div className="p-8 space-y-8">
              {/* Experience Section */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <Briefcase className="w-6 h-6 text-indigo-500" />
                  <h2 className="text-2xl font-bold text-gray-800">Work Experience</h2>
                </div>
                
                <div className="space-y-8">
                  {data?.experience?.map((exp, index) => (
                    <div key={index} className="relative pl-6 border-l-2 border-indigo-100">
                      <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-indigo-500"></div>
                      <div className="mb-2">
                        <span className="text-sm font-medium text-indigo-500 bg-indigo-50 py-1 px-2 rounded">
                          {exp.period}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-800 mb-1">{exp.title}</h3>
                      <div className="flex items-center gap-2 text-gray-600 mb-3">
                        <span className="font-medium">{exp.company}</span>
                      </div>
                      <ul className="space-y-2">
                        {exp.achievements?.map((achievement, i) => (
                          <li key={i} className="flex items-start gap-2 text-gray-600">
                            <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2"></div>
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education Section */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <BookOpen className="w-6 h-6 text-indigo-500" />
                  <h2 className="text-2xl font-bold text-gray-800">Education</h2>
                </div>
                
                <div className="space-y-6">
                  {data?.education?.map((edu, index) => (
                    <div key={index} className="bg-gray-50 p-6 rounded-xl">
                      <div className="mb-2">
                        <span className="text-sm font-medium text-indigo-500 bg-indigo-50 py-1 px-2 rounded">
                          {edu.period}
                        </span>
                      </div>
                      {edu.degree && <h3 className="text-xl font-bold text-gray-800 mb-1">{edu.degree}</h3>}
                      <div className="text-gray-600">
                        <span className="font-medium">{edu.institution}</span>
                        {edu.gpa && <p className="mt-1">GPA: {edu.gpa}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Projects Section */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <Code className="w-6 h-6 text-indigo-500" />
                  <h2 className="text-2xl font-bold text-gray-800">Projects</h2>
                </div>
                
                <div className="space-y-6">
                  {data?.projects?.map((project, index) => (
                    <div key={index} className="bg-gray-50 p-6 rounded-xl">
                      <div className="mb-2">
                        <span className="text-sm font-medium text-indigo-500 bg-indigo-50 py-1 px-2 rounded">
                          {project.period}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-800 mb-2">{project.title}</h3>
                      <p className="text-gray-600 mb-3">{project.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies?.map((tech, i) => (
                          <span key={i} className="text-sm bg-white text-gray-600 px-3 py-1 rounded">
                            {tech}
                          </span>
                        ))}
                      </div>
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

CvTemplate3.displayName = 'CvTemplate3';

export default CvTemplate3;