import React, { forwardRef } from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import Image from 'next/image';
import { useUser } from '@/lib/UserContext';
import cvData from './data/CvData';

const CvTemplate6 = forwardRef<HTMLDivElement, {loadInitialData: boolean}>(
  ({loadInitialData}, ref) => {
    const { user } = useUser();
    const data = loadInitialData ? cvData : user;
    
    return (
      <div ref={ref} className="w-[210mm] h-full bg-white mx-auto shadow-lg">
        <div className="grid grid-cols-12 h-full">
          {/* Left Column */}
          <div className="col-span-4 bg-gray-800 text-white p-8">
            {/* Profile Image */}
            <div className="mb-8">
              {data?.profile?.imageUrl && (
                <div className="w-36 h-36 mx-auto mb-8 rounded-full overflow-hidden border-4 border-white shadow-lg">
                  <Image 
                    src={data.profile.imageUrl}
                    alt="Profile"
                    width={144}
                    height={144}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>

            {/* Contact Information */}
            <div className="mb-8">
              <h2 className="text-lg font-semibold tracking-wider mb-4 border-b border-gray-600 pb-2">Contact</h2>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4" />
                  <span>{data?.contact?.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4" />
                  <span>{data?.contact?.email}</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4" />
                  <span>{data?.contact?.address}</span>
                </div>
              </div>
            </div>

            {/* Skills */}
            <div className="mb-8">
              <h2 className="text-lg font-semibold tracking-wider mb-4 border-b border-gray-600 pb-2">Technical Skills</h2>
              <div className="space-y-3">
                {data?.skills?.map((skill, index) => (
                  <div key={skill} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span>{skill}</span>
                      <span>{90 - (index * 5)}%</span>
                    </div>
                    <div className="w-full bg-gray-600 h-1.5 rounded-full">
                      <div 
                        className="bg-white h-1.5 rounded-full transition-all duration-500"
                        style={{ width: `${90 - (index * 5)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Languages */}
            <div>
              <h2 className="text-lg font-semibold tracking-wider mb-4 border-b border-gray-600 pb-2">Languages</h2>
              <div className="space-y-3">
                {data?.languages?.map((lang, i) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span>{lang.name}</span>
                    <span className="text-gray-400">{lang.level}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="col-span-8 p-8">
            {/* Header */}
            <div className="mb-10">
              <h1 className="text-4xl font-bold tracking-tight mb-1">
                {`${data?.profile?.firstName} ${data?.profile?.lastName}`}
              </h1>
              <h2 className="text-xl text-gray-500 mb-4">{data?.profile?.jobTitle}</h2>
              <p className="text-gray-600 leading-relaxed">
                {data?.profile?.about}
              </p>
            </div>

            {/* Work Experience */}
            <div className="mb-8">
              <h2 className="text-lg font-semibold tracking-wider mb-4 border-b border-gray-300 pb-2">Work Experience</h2>
              <div className="space-y-6">
                {data?.experience?.map((exp, index) => (
                  <div key={index} className="border-l-2 border-gray-200 pl-4">
                    <h3 className="font-bold text-gray-800">{exp.title}</h3>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-600 font-medium">{exp.company}</span>
                      <span className="text-sm text-gray-500">{exp.period}</span>
                    </div>
                    <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                      {exp.achievements?.map((achievement, i) => (
                        <li key={i}>{achievement}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Projects Section */}
            <div className="mb-8">
              <h2 className="text-lg font-semibold tracking-wider mb-4 border-b border-gray-300 pb-2">Notable Projects</h2>
              <div className="grid grid-cols-2 gap-4">
                {data?.projects?.map((project) => (
                  <div key={project.title} className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-bold text-gray-800 mb-1">{project.title}</h3>
                    <p className="text-sm text-gray-600 mb-2">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {project.technologies?.map((tech) => (
                        <span key={tech} className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <p className="text-sm text-gray-600">{project.period}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="mb-8">
              <h2 className="text-lg font-semibold tracking-wider mb-4 border-b border-gray-300 pb-2">Education</h2>
              <div className="space-y-4">
                {data?.education?.map((edu, index) => (
                  <div key={index}>
                    {edu.degree && <h3 className="font-bold text-gray-800">{edu.degree}</h3>}
                    <p className="text-gray-600">{edu.institution}</p>
                    <p className="text-sm text-gray-500">{edu.period}</p>
                    {edu.gpa && <p className="text-sm text-gray-600">GPA: {edu.gpa}</p>}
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

CvTemplate6.displayName = 'CvTemplate6';

export default CvTemplate6;
