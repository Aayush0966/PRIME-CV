import React from 'react'
import Image from 'next/image'
import cvData from './data/cvTemplate1Data';
import { useUser } from '@/lib/UserContext';

const CvTemplate1: React.FC<{loadInitialData: boolean}> = ({loadInitialData}) => {
  const { user } = useUser();
  const data = loadInitialData ? cvData : user;

  return (
    <div className="w-[210mm] h-full bg-white mx-auto shadow-lg">
      <div className="grid grid-cols-12 h-full">
        {/* Left Column */}
        <div className="col-span-4 bg-[#1a2942] text-white p-8 h-full">
          {/* Profile Image */}
          <div className="mb-8 flex justify-center">
            {data?.profile?.image && (
              <Image 
                src={data.profile.image}
                alt="Profile"
                width={128}
                height={128}
                className="rounded-full border-4 border-white"
              />
            )}
          </div>

          {/* Contact Section */}
          <div className="mb-12">
            <h3 className="font-bold text-lg mb-4 tracking-wider border-b border-white/30 pb-2">CONTACT</h3>
            <div className="space-y-3 text-sm">
              <div className="flex gap-3">
                <span>{data?.contact?.phone}</span>
              </div>
              <div className="flex gap-3">
                <span>{data?.contact?.email} </span>
              </div>
              <div className="flex gap-3">
                <span>{data?.contact?.address}</span>
              </div>
            </div>
          </div>

          {/* Education Section */}
          <div className="mb-10">
            <h3 className="font-bold text-base mb-4 tracking-wider">EDUCATION</h3>
            <div className="w-full h-[1px] bg-white/30 mb-4"></div>
            <div className="space-y-4">
              {data?.education?.map((edu, index) => (
                <div key={index}>
                  <p className="text-xs text-gray-300">{edu.period}</p>
                  <p className="font-medium text-sm">{edu.institution}</p>
                  {edu.degree && <p className="text-xs">{edu.degree}</p>}
                  {edu.gpa && <p className="text-xs">GPA: {edu.gpa}</p>}
                </div>
              ))}
            </div>
          </div>

          {/* Skills Section */}
          <div className="mb-10">
            <h3 className="font-bold text-base mb-4 tracking-wider">SKILLS</h3>
            <div className="w-full h-[1px] bg-white/30 mb-4"></div>
            <ul className="space-y-1 text-sm">
              {data?.skills?.map((skill, index) => (
                <li key={index}>• {skill}</li>
              ))}
            </ul>
          </div>

          {/* Languages Section */}
          <div>
            <h3 className="font-bold text-base mb-4 tracking-wider">LANGUAGES</h3>
            <div className="w-full h-[1px] bg-white/30 mb-4"></div>
            <ul className="space-y-1 text-sm">
              {data?.languages?.map((lang, index) => (
                <li key={index}>• {lang.name} ({lang.level})</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column */}
        <div className="col-span-8 p-8 text-[#2d3748] h-full">
          {/* Header */}
          <div className="mb-10">
            <h1 className="text-3xl flex items-baseline gap-2">
              <span className="font-bold">{data?.profile?.firstName}</span>
              <span className="font-light text-[#173a77]">{data?.profile?.lastName}</span>
            </h1>
            <p className="text-[#4a5568] text-sm tracking-[0.2em] mt-2 uppercase">{data?.profile?.jobTitle}</p>
          </div>

          {/* Profile Section */}
          <div className="mb-8">
            <h3 className="font-bold text-lg mb-3 text-[#133877]">PROFILE</h3>
            <div className="w-full h-[2px] bg-[#e2e8f0] mb-4"></div>
            <p className="text-[#4a5568] text-sm leading-relaxed">{data?.profile?.about}</p>
          </div>

          {/* Work Experience Section */}
          <div className="mb-8">
            <h3 className="text-[#133877] font-bold text-base mb-3">WORK EXPERIENCE</h3>
            <div className="w-full h-[1px] bg-[#e2e8f0] mb-4"></div>
            <div className="space-y-6">
              {data?.experience?.map((exp, index) => (
                <div key={index}>
                  <div className="flex justify-between items-center">
                    <h4 className="font-semibold text-[#2d3748] text-base">{exp?.company}</h4>
                    <span className="text-sm text-[#4a5568]">{exp?.period}</span>
                  </div>
                  <p className="text-sm text-[#4a5568] italic mb-2">{exp?.title}</p>
                  <ul className="text-sm text-[#4a5568] space-y-1">
                    {exp?.achievements?.map((achievement, i) => (
                      <li key={i}>• {achievement}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Projects Section */}
          <div className="mb-8">
            <h3 className="text-[#133877] font-bold text-base mb-3">PROJECTS</h3>
            <div className="w-full h-[1px] bg-[#e2e8f0] mb-4"></div>
            <div className="space-y-6">
              {data?.projects?.map((project, index) => (
                <div key={index}>
                  <div className="flex justify-between items-center">
                    <h4 className="font-semibold text-[#2d3748] text-base">{project?.title}</h4>
                    <span className="text-sm text-[#4a5568]">{project?.period}</span>
                  </div>
                  <p className="text-sm text-[#4a5568] italic mb-2">{project?.technologies.join(', ')}</p>
                  <p className="text-sm text-[#4a5568] mb-2">{project?.description}</p>
                  <div className="flex gap-4 text-sm text-blue-600">
                    {project?.projectUrl && (
                      <a href={project.projectUrl} target="_blank" rel="noopener noreferrer">Live Demo</a>
                    )}
                    {project?.githubUrl && (
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* References Section */}
          <div className="mt-8">
            <h3 className="text-[#133877] font-bold text-base mb-3">REFERENCE</h3>
            <div className="w-full h-[1px] bg-[#e2e8f0] mb-3"></div>
            <div className="grid grid-cols-2 gap-6">
              {data?.references?.map((ref, index) => (
                <div key={index}>
                  <p className="font-medium text-[#2d3748] text-sm">{ref?.name}</p>
                  <p className="text-sm text-[#4a5568]">{ref?.position}</p>
                  <p className="text-sm text-[#4a5568]">Phone: {ref?.phone}</p>
                  <p className="text-sm text-[#4a5568]">Email: {ref?.email}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CvTemplate1;