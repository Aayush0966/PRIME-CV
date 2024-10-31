import React, { forwardRef } from 'react';
import { Mail, Phone, Linkedin, MapPin, Award, Briefcase, GraduationCap, Code, Languages, Trophy } from 'lucide-react';
import Image from 'next/image';
import cvData from './data/CvData';
import { useUser } from '@/lib/UserContext';

const CvTemplate4 = forwardRef<HTMLDivElement, {loadInitialData: boolean}>(
  ({loadInitialData}, ref) => {
    const { user } = useUser();
    const data = loadInitialData ? cvData : user;

    return (
      <div ref={ref} className="w-[210mm] h-full bg-white mx-auto shadow-lg">
        {/* Header Section */}
        <header className="border-b-2 border-gray-300 p-8">
          <h1 className="text-4xl font-bold text-gray-800">
            {`${data?.profile?.firstName} ${data?.profile?.lastName}`}
          </h1>
          <h2 className="text-2xl text-blue-600 mt-1">{data?.profile?.jobTitle}</h2>
          
          <div className="flex flex-wrap gap-6 mt-4 text-gray-600">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4" /> {data?.contact?.email}
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4" /> {data?.contact?.phone}
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" /> {data?.contact?.address}
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="p-8">
          {/* Summary Section */}
          <section className="mt-8">
            <div className="flex items-center gap-2 mb-4">
              <Award className="w-5 h-5 text-blue-600" />
              <h3 className="text-xl font-semibold text-gray-800">Professional Summary</h3>
            </div>
            <p className="text-gray-600 leading-relaxed">
              {data?.profile?.about}
            </p>
          </section>

          {/* Experience Section */}
          <section className="mt-8">
            <div className="flex items-center gap-2 mb-4">
              <Briefcase className="w-5 h-5 text-blue-600" />
              <h3 className="text-xl font-semibold text-gray-800">Work Experience</h3>
            </div>
            
            {data?.experience?.map((exp, index) => (
              <div key={index} className="mb-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold text-gray-800">{exp?.title}</h4>
                    <div className="text-blue-600">{exp?.company}</div>
                  </div>
                  <div className="text-gray-600">{exp?.period}</div>
                </div>
                <ul className="list-disc ml-5 mt-2 text-gray-600 space-y-1">
                  {exp?.achievements?.map((achievement, i) => (
                    <li key={i}>{achievement}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          {/* Projects Section */}
          <section className="mt-8">
            <div className="flex items-center gap-2 mb-4">
              <Code className="w-5 h-5 text-blue-600" />
              <h3 className="text-xl font-semibold text-gray-800">Projects</h3>
            </div>
            {data?.projects?.map((project, index) => (
              <div key={index} className="mb-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold text-gray-800">{project?.title}</h4>
                    <p className="text-gray-600">{project?.description}</p>
                  </div>
                  <div className="text-gray-600">{project?.period}</div>
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {project?.technologies?.map((tech, i) => (
                    <span key={i} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </section>

          {/* Skills Section */}
          <section className="mt-8">
            <div className="flex items-center gap-2 mb-4">
              <Code className="w-5 h-5 text-blue-600" />
              <h3 className="text-xl font-semibold text-gray-800">Technical Skills</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {data?.skills?.map((skill) => (
                <span key={skill} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                  {skill}
                </span>
              ))}
            </div>
          </section>

          {/* Education Section */}
          <section className="mt-8">
            <div className="flex items-center gap-2 mb-4">
              <GraduationCap className="w-5 h-5 text-blue-600" />
              <h3 className="text-xl font-semibold text-gray-800">Education</h3>
            </div>
            {data?.education?.map((edu, index) => (
              <div key={index} className="flex justify-between items-start mb-4">
                <div>
                  {edu?.degree && (
                    <h4 className="font-semibold text-gray-800">{edu?.degree}</h4>
                  )}
                  <div className="text-blue-600">{edu?.institution}</div>
                  {edu?.gpa && <div className="text-gray-600">GPA: {edu?.gpa}</div>}
                </div>
                <div className="text-gray-600">{edu?.period}</div>
              </div>
            ))}
          </section>

          {/* Languages Section */}
          <section className="mt-8">
            <div className="flex items-center gap-2 mb-4">
              <Languages className="w-5 h-5 text-blue-600" />
              <h3 className="text-xl font-semibold text-gray-800">Languages</h3>
            </div>
            <div className="flex flex-wrap gap-4 text-gray-600">
              {data?.languages?.map((lang, index) => (
                <span key={index}>
                  {lang?.name} ({lang?.level})
                </span>
              ))}
            </div>
          </section>
        </div>
      </div>
    );
  }
);

CvTemplate4.displayName = 'CvTemplate4';
export default CvTemplate4;