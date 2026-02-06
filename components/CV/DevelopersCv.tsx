
import React, { forwardRef } from 'react';
import Image from 'next/image';
import { Code, Mail, Phone, MapPin } from 'lucide-react';
import { CvData } from '../../types/CvData';

const DevelopersCv = forwardRef<HTMLDivElement, { cvData: CvData }>(
  ({ cvData }, ref) => {
    const data = cvData;

    return (
      <div ref={ref} className="w-[210mm] h-auto bg-white mx-auto shadow-lg font-sans pb-8">
        {/* Header Section */}
        <header className="px-8 pt-8 pb-6 border-b-2 border-gray-200">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {data?.profile?.firstName} {data?.profile?.lastName}
              </h1>
              <h2 className="text-xl text-blue-600 mt-1 font-medium">
                {data?.profile?.jobTitle}
              </h2>
              <p className="mt-3 text-gray-600 max-w-2xl leading-relaxed">
                {data?.profile?.about}
              </p>
            </div>
            {data?.profile?.imageUrl && (
              <Image
                src={data.profile.imageUrl}
                alt={`${data?.profile?.firstName} ${data?.profile?.lastName}`}
                width={100}
                height={100}
                className="rounded-full"
              />
            )}
          </div>

          {/* Contact Information */}
          <div className="mt-4 flex flex-wrap gap-4 text-sm text-gray-600">
            {data?.contact?.email && (
              <div className="inline-flex items-center gap-1.5">
                <Mail size={14} className="flex-shrink-0" />
                <span className="leading-none">{data.contact.email}</span>
              </div>
            )}
            {data?.contact?.phone && (
              <div className="inline-flex items-center gap-1.5">
                <Phone size={14} className="flex-shrink-0" />
                <span className="leading-none">{data.contact.phone}</span>
              </div>
            )}
            {data?.contact?.address && (
              <div className="inline-flex items-center gap-1.5">
                <MapPin size={14} className="flex-shrink-0" />
                <span className="leading-none">{data.contact.address}</span>
              </div>
            )}
          </div>
        </header>

        <div className="grid grid-cols-12 gap-6 p-8">
          {/* Main Content */}
          <div className="col-span-8 space-y-6">
            {/* Technical Skills */}
            <section>
              <h3 className="text-lg font-bold text-gray-900 mb-3 inline-flex items-center gap-2">
                <Code size={18} className="flex-shrink-0" />
                <span>Technical Skills</span>
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {data?.hardSkills?.map((skill, index) => (
                  <div key={index} className="bg-gray-50 p-2 rounded">
                    <span className="text-sm text-gray-700">{skill}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Work Experience */}
            <section>
              <h3 className="text-lg font-bold text-gray-900 mb-4">Professional Experience</h3>
              <div className="space-y-6">
                {data?.experience?.map((exp, index) => (
                  <div key={index} className="border-l-2 border-blue-600 pl-4">
                    <div className="flex justify-between items-baseline">
                      <h4 className="font-semibold text-gray-900">
                        {exp?.title} at {exp?.company}
                      </h4>
                      <span className="text-sm text-gray-600">{exp?.period}</span>
                    </div>
                    <ul className="mt-2 space-y-2">
                      {exp?.achievements?.map((achievement, i) => (
                        <li key={i} className="text-gray-700 text-sm">
                          • {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Projects */}
            <section>
              <h3 className="text-lg font-bold text-gray-900 mb-4">Featured Projects</h3>
              <div className="space-y-6">
                {data?.projects?.map((project, index) => (
                  <div key={index} className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex justify-between items-start">
                      <h4 className="font-semibold text-gray-900">{project?.title}</h4>
                      <span className="text-sm text-gray-600">{project?.period}</span>
                    </div>
                    <p className="text-sm text-gray-700 mt-2">{project?.description}</p>
                    {project?.githubUrl && (
                      <p className="text-sm text-gray-600 mt-1">
                        Repository: {project.githubUrl}
                      </p>
                    )}
                    {project?.projectUrl && (
                      <p className="text-sm text-gray-600">
                        Live Demo: {project.projectUrl}
                      </p>
                    )}
                    <div className="flex flex-wrap gap-2 mt-2">
                      {project?.technologies.map((tech, i) => (
                        <span key={i} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="col-span-4 space-y-6">
            {/* Education */}
            <section>
              <h3 className="text-lg font-bold text-gray-900 mb-3">Education</h3>
              <div className="space-y-4">
                {data?.education?.map((edu, index) => (
                  <div key={index} className="border-l-2 border-gray-200 pl-3">
                    <p className="font-medium text-gray-900">{edu.institution}</p>
                    <p className="text-sm text-gray-700">{edu.degree}</p>
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>{edu.period}</span>
                      {edu.gpa && <span>GPA: {edu.gpa}</span>}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Languages */}
            <section>
              <h3 className="text-lg font-bold text-gray-900 mb-3">Languages</h3>
              <div className="space-y-2">
                {data?.languages?.map((lang, index) => (
                  <div key={index} className="flex justify-between text-sm">
                    <span className="text-gray-900">{lang.name}</span>
                    <span className="text-gray-600">{lang.level}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* References */}
            <section>
              <h3 className="text-lg font-bold text-gray-900 mb-3">References</h3>
              <div className="space-y-4">
                {data?.references?.map((ref, index) => (
                  <div key={index} className="text-sm">
                    <p className="font-medium text-gray-900">{ref?.name}</p>
                    <p className="text-gray-700">{ref?.position}</p>
                    <p className="text-gray-600">{ref?.phone}</p>
                    <p className="text-gray-600">{ref?.email}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    );
  }
);

DevelopersCv.displayName = 'DevelopersCv';

export default DevelopersCv;