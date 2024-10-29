import React from 'react'
import Image from 'next/image'

interface CvData {
  profile: {
    firstName: string;
    lastName: string;
    jobTitle: string;
    image: string;
    about: string;
  };
  contact: {
    phone: string;
    email: string;
    address: string;
  };
  education: Array<{
    period: string;
    institution: string;
    degree?: string;
    gpa?: string;
  }>;
  skills: string[];
  languages: Array<{
    name: string;
    level: string;
  }>;
  experience: Array<{
    company: string;
    period: string;
    title: string;
    achievements: string[];
  }>;
  references: Array<{
    name: string;
    position: string;
    phone: string;
    email: string;
  }>;
}

const cvData: CvData = {
  profile: {
    firstName: "Michael",
    lastName: "Anderson",
    jobTitle: "Marketing Manager",
    image: "/avatar/avatar1.jpeg",
    about: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  },
  contact: {
    phone: "+123 456 789",
    email: "mail@mail@domain.com",
    address: "123 Anywhere St, Any City",
  },
  education: [
    {
      period: "2029 - 2030",
      institution: "WESTERN UNIVERSITY",
      degree: "Master of Business",
    },
    {
      period: "2025 - 2029",
      institution: "EASTERN UNIVERSITY",
      gpa: "3.8/4.0",
    },
  ],
  skills: [
    "Project Management",
    "Public Relations",
    "Teamwork",
    "Leadership",
    "Effective Communication",
    "Critical Thinking",
  ],
  languages: [
    { name: "English", level: "Fluent" },
    { name: "French", level: "Fluent" },
    { name: "German", level: "Basic" },
    { name: "Spanish", level: "Intermediate" },
  ],
  experience: [
    {
      company: "Marketing Studio",
      period: "2020 - PRESENT",
      title: "Marketing Manager & Specialist",
      achievements: [
        "Developed and executed comprehensive marketing strategies",
        "Led a team of marketing professionals",
        "Increased company revenue by 150%",
      ],
    },
    {
      company: "Fangirl Studio",
      period: "2019 - 2020",
      title: "Marketing Manager & Specialist",
      achievements: [
        "Managed marketing budget and campaigns",
        "Developed marketing strategies",
      ],
    },
    {
      company: "Studio Bluebow",
      period: "2018 - 2019",
      title: "Marketing & Design Specialist",
      achievements: [
        "Developed and executed strong relationships with vendors, agencies",
        "Created marketing materials and presentations",
        "Managed social media content strategy across all marketing channels",
      ],
    },
  ],
  references: [
    {
      name: "Estelle Darcy",
      position: "CEO",
      phone: "+123-456-7890",
      email: "estelle@domain.com",
    },
    {
      name: "Harper Richard",
      position: "Manager",
      phone: "+123-456-7890",
      email: "harper@domain.com",
    },
  ],
};

const CvTemplate1: React.FC = () => {
  return (
    <div className="w-auto h-full mx-auto bg-white overflow-auto">
      <div className="grid grid-cols-12">
        {/* Left Column */}
        <div className="col-span-4 bg-[#1a2942] text-white p-8">
          {/* Profile Image */}
          <div className="mb-8 flex justify-center">
            <Image 
              src={cvData.profile.image}
              alt="Profile"
              width={128}
              height={128}
              className="rounded-full border-4 border-white"
            />
          </div>

          {/* Contact Section */}
          <div className="mb-12">
            <h3 className="font-bold text-lg mb-4 tracking-wider border-b border-white/30 pb-2">CONTACT</h3>
            <div className="space-y-3 text-sm">
              <div className="flex gap-3">
                <span>{cvData.contact.phone}</span>
              </div>
              <div className="flex gap-3">
                <span>{cvData.contact.email}</span>
              </div>
              <div className="flex gap-3">
                <span>{cvData.contact.address}</span>
              </div>
            </div>
          </div>

          {/* Education Section */}
          <div className="mb-10">
            <h3 className="font-bold text-base mb-4 tracking-wider">EDUCATION</h3>
            <div className="w-full h-[1px] bg-white/30 mb-4"></div>
            <div className="space-y-4">
              {cvData.education.map((edu, index) => (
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
              {cvData.skills.map((skill, index) => (
                <li key={index}>• {skill}</li>
              ))}
            </ul>
          </div>

          {/* Languages Section */}
          <div>
            <h3 className="font-bold text-base mb-4 tracking-wider">LANGUAGES</h3>
            <div className="w-full h-[1px] bg-white/30 mb-4"></div>
            <ul className="space-y-1 text-sm">
              {cvData.languages.map((lang, index) => (
                <li key={index}>• {lang.name} ({lang.level})</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column */}
        <div className="col-span-8 p-8 text-[#2d3748]">
          {/* Header */}
          <div className="mb-10">
            <h1 className="text-3xl flex items-baseline gap-2">
              <span className="font-bold">{cvData.profile.firstName}</span>
              <span className="font-light text-[#173a77]">{cvData.profile.lastName}</span>
            </h1>
            <p className="text-[#4a5568] text-sm tracking-[0.2em] mt-2 uppercase">{cvData.profile.jobTitle}</p>
          </div>

          {/* Profile Section */}
          <div className="mb-8">
            <h3 className="font-bold text-lg mb-3 text-[#133877]">PROFILE</h3>
            <div className="w-full h-[2px] bg-[#e2e8f0] mb-4"></div>
            <p className="text-[#4a5568] text-sm leading-relaxed">{cvData.profile.about}</p>
          </div>

          {/* Work Experience Section */}
          <div>
            <h3 className="text-[#133877] font-bold text-base mb-3">WORK EXPERIENCE</h3>
            <div className="w-full h-[1px] bg-[#e2e8f0] mb-4"></div>
            <div className="space-y-6">
              {cvData.experience.map((exp, index) => (
                <div key={index}>
                  <div className="flex justify-between items-center">
                    <h4 className="font-semibold text-[#2d3748] text-base">{exp.company}</h4>
                    <span className="text-sm text-[#4a5568]">{exp.period}</span>
                  </div>
                  <p className="text-sm text-[#4a5568] italic mb-2">{exp.title}</p>
                  <ul className="text-sm text-[#4a5568] space-y-1">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i}>• {achievement}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* References Section */}
          <div className="mt-8">
            <h3 className="text-[#133877] font-bold text-base mb-3">REFERENCE</h3>
            <div className="w-full h-[1px] bg-[#e2e8f0] mb-3"></div>
            <div className="grid grid-cols-2 gap-6">
              {cvData.references.map((ref, index) => (
                <div key={index}>
                  <p className="font-medium text-[#2d3748] text-sm">{ref.name}</p>
                  <p className="text-sm text-[#4a5568]">{ref.position}</p>
                  <p className="text-sm text-[#4a5568]">Phone: {ref.phone}</p>
                  <p className="text-sm text-[#4a5568]">Email: {ref.email}</p>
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