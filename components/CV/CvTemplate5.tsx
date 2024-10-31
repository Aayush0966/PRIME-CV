import React, { forwardRef } from 'react';
import { Mail, Phone, Linkedin, Github, MapPin, Award, Briefcase, GraduationCap, Code, Languages, Trophy, User, Link } from 'lucide-react';
import Image from 'next/image';
import cvData from './data/CvData';
import { useUser } from '@/lib/UserContext';

const CvTemplate5 = forwardRef<HTMLDivElement, {loadInitialData: boolean}>(
  ({loadInitialData}, ref) => {
    const { user } = useUser();
    const data = loadInitialData ? cvData : user;

    return (
      <div ref={ref} className="w-[210mm] h-full bg-gray-50 mx-auto shadow-lg">
        <div className="grid grid-cols-12 h-full">
          {/* Left Sidebar */}
          <div className="col-span-4 bg-indigo-900 text-white p-8">
            {/* Profile Image */}
            <div className="flex flex-col items-center mb-8">
              {data?.profile?.imageUrl && (
                <div className="w-32 h-32 rounded-full bg-white mb-4 overflow-hidden">
                  <Image 
                    src={data.profile.imageUrl}
                    alt="Profile"
                    width={150}
                    height={150}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <h1 className="text-2xl font-bold">
                {`${data?.profile?.firstName} ${data?.profile?.lastName}`}
              </h1>
              <h2 className="text-indigo-300 mt-1">{data.profile.jobTitle}</h2>
            </div>

            {/* Contact Info */}
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-indigo-300" />
                <span className="text-sm">{data.contact.email}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-indigo-300" />
                <span className="text-sm">{data.contact.phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-indigo-300" />
                <span className="text-sm">{data.contact.address}</span>
              </div>
            </div>

            {/* Skills */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Code className="w-5 h-5 text-indigo-300" />
                Skills
              </h3>
              <div className="space-y-2">
                {data?.skills?.map((skill, index) => (
                  <div key={skill}>
                    <div className="flex justify-between text-sm mb-1">
                      <span>{skill}</span>
                    </div>
                    <div className="w-full bg-indigo-950 rounded-full h-2">
                      <div 
                        className="bg-indigo-300 h-2 rounded-full" 
                        style={{ width: `${90 - (index * 5)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Languages */}
            <div>
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Languages className="w-5 h-5 text-indigo-300" />
                Languages
              </h3>
              <div className="space-y-2">
                {data?.languages?.map((lang, i) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span>{lang.name}</span>
                    <span className="text-indigo-300">{lang.level}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="col-span-8 p-8">
            {/* Professional Summary */}
            <section className="mb-8">
              <h3 className="text-2xl font-bold text-indigo-900 mb-4 flex items-center gap-2">
                <User className="w-6 h-6" />
                Professional Summary
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {data.profile.about}
              </p>
            </section>

            {/* Experience */}
            <section className="mb-8">
              <h3 className="text-2xl font-bold text-indigo-900 mb-4 flex items-center gap-2">
                <Briefcase className="w-6 h-6" />
                Work Experience
              </h3>
              
              <div className="space-y-6">
                {data?.experience?.map((exp, index) => (
                  <div key={index} className="relative pl-6 border-l-2 border-indigo-200 pb-6">
                    <div className="absolute w-3 h-3 bg-indigo-500 rounded-full -left-[7px] top-2" />
                    <div>
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="text-lg font-semibold text-indigo-900">{exp.title}</h4>
                          <div className="text-indigo-600">{exp.company}</div>
                        </div>
                        <div className="text-gray-500 text-sm">{exp.period}</div>
                      </div>
                      <ul className="list-disc ml-4 mt-2 text-gray-600 space-y-1">
                        {exp.achievements?.map((achievement, i) => (
                          <li key={i}>{achievement}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Projects */}
            <section className="mb-8">
              <h3 className="text-2xl font-bold text-indigo-900 mb-4 flex items-center gap-2">
                <Link className="w-6 h-6" />
                Featured Projects
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {data?.projects?.map((project) => (
                  <div key={project.title} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                    <h4 className="font-semibold text-indigo-900">{project.title}</h4>
                    <p className="text-sm text-gray-600 mt-2">
                      {project.description}
                    </p>
                    <div className="flex gap-2 mt-2">
                      {project.technologies?.map((tech) => (
                        <span key={tech} className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Education */}
            <section>
              <h3 className="text-2xl font-bold text-indigo-900 mb-4 flex items-center gap-2">
                <GraduationCap className="w-6 h-6" />
                Education
              </h3>
              <div className="space-y-4">
                {data?.education?.map((edu, index) => (
                  <div key={index} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                    <div className="flex justify-between">
                      <div>
                        {edu.degree && (
                          <h4 className="font-semibold text-indigo-900">{edu.degree}</h4>
                        )}
                        <div className="text-indigo-600">{edu.institution}</div>
                        {edu.gpa && <div className="text-gray-600 mt-1">GPA: {edu.gpa}</div>}
                      </div>
                      <div className="text-gray-500">{edu.period}</div>
                    </div>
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

CvTemplate5.displayName = 'CvTemplate5';

export default CvTemplate5; 