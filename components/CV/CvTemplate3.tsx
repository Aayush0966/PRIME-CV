import React from 'react';
import Image from 'next/image';
import { Calendar, Mail, Phone, MapPin, Globe, Linkedin, Github, Award, BookOpen, Briefcase } from 'lucide-react';

const CvTemplate3 = () => {
  return (
    <div className="max-w-[1000px] mx-auto p-8 font-inter bg-gray-50 min-h-screen">
      <div className="flex flex-col lg:flex-row bg-white shadow-lg rounded-xl overflow-hidden">
        {/* Left Column - Dark Section */}
        <div className="w-full lg:w-[380px] bg-slate-800 text-white p-8">
          {/* Profile Section */}
          <div className="mb-8">
            <div className="relative w-32 h-32 mx-auto mb-4">
              <Image 
                src="/avatar/avatar4.jpeg"
                alt="Profile"
                width={228}
                height={228}
                className="rounded-md object-cover shadow-md"
              />
            </div>
            <div className="text-center">
              <h1 className="text-2xl font-semibold text-white mb-1">
                William Parker
              </h1>
              <p className="text-gray-400 text-sm uppercase tracking-wider">
                Product Designer
              </p>
            </div>
          </div>

          {/* Simplified Contact Info */}
          <div className="space-y-6 mb-10">
            <h2 className="text-lg font-semibold text-gray-200 border-b border-gray-600 pb-2">
              Contact Information
            </h2>
            <div className="space-y-3">
              {[
                { icon: <Phone className="w-4 h-4" />, text: "+1 (123) 456-7890", href: "tel:+11234567890" },
                { icon: <Mail className="w-4 h-4" />, text: "william.parker@email.com", href: "mailto:william.parker@email.com" },
                { icon: <MapPin className="w-4 h-4" />, text: "San Francisco, CA", href: "#" },
                { icon: <Globe className="w-4 h-4" />, text: "portfolio.design", href: "#" },
                { icon: <Linkedin className="w-4 h-4" />, text: "linkedin.com/in/wparker", href: "#" },
                { icon: <Github className="w-4 h-4" />, text: "github.com/wparker", href: "#" }
              ].map((item, index) => (
                <a 
                  key={index}
                  href={item.href}
                  className="flex items-center gap-3 text-sm text-gray-300"
                >
                  <span className="text-gray-400">
                    {item.icon}
                  </span>
                  <span>{item.text}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Simplified Skills */}
          <div className="mb-10">
            <h2 className="text-lg font-semibold text-gray-200 border-b border-gray-600 pb-2">
              Technical Expertise
            </h2>
            <div className="space-y-3 mt-4">
              {[
                { skill: 'UI/UX Design', level: 90 },
                { skill: 'Figma', level: 85 },
                { skill: 'Adobe XD', level: 80 },
                { skill: 'Sketch', level: 75 },
                { skill: 'Prototyping', level: 85 }
              ].map((item, index) => (
                <div key={index} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span>{item.skill}</span>
                    <span className="text-gray-400">{item.level}%</span>
                  </div>
                  <div className="w-full h-2 bg-gray-700 rounded">
                    <div 
                      className="h-full bg-gray-300 rounded"
                      style={{ width: `${item.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Simplified Languages */}
          <div>
            <h2 className="text-lg font-semibold text-gray-200 border-b border-gray-600 pb-2">
              Languages
            </h2>
            <div className="grid grid-cols-2 gap-3 mt-4">
              {[
                { language: 'English', level: 'Native' },
                { language: 'Spanish', level: 'Professional' },
                { language: 'French', level: 'Intermediate' },
                { language: 'German', level: 'Basic' }
              ].map((item, index) => (
                <div key={index} className="bg-slate-700 p-3 rounded">
                  <div className="text-sm">{item.language}</div>
                  <div className="text-xs text-gray-400">{item.level}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column changes */}
        <div className="flex-1 bg-white">
          {/* Professional Summary - simplified */}
          <div className="p-8 border-b">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Professional Summary</h2>
            <p className="text-gray-600">
              Innovative Product Designer with 5+ years of experience creating user-centered digital solutions.
              Specialized in translating complex problems into intuitive interfaces that drive user engagement and business growth.
              Passionate about creating accessible and inclusive design systems that scale.
            </p>
          </div>

          {/* Main Content - simplified styling */}
          <div className="p-8 space-y-8">
            {/* Experience Section */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Briefcase className="w-6 h-6 text-indigo-500" />
                <h2 className="text-2xl font-bold text-gray-800">Work Experience</h2>
              </div>
              
              <div className="space-y-8">
                {[
                  {
                    period: '2020 - Present',
                    role: 'Senior Product Designer',
                    company: 'Advanced Industries',
                    location: 'San Francisco, CA',
                    achievements: [
                      'Led the redesign of core product, increasing user engagement by 45%',
                      'Managed a team of 4 designers, delivering 12 major projects',
                      'Implemented design system reducing development time by 30%',
                      'Conducted user research and usability testing with 200+ participants'
                    ]
                  },
                  {
                    period: '2018 - 2020',
                    role: 'Product Designer',
                    company: 'Tech Innovations Corp',
                    location: 'New York, NY',
                    achievements: [
                      'Designed mobile-first interfaces for 5 enterprise applications',
                      'Improved user satisfaction scores by 35%',
                      'Created and maintained component library used by 3 product teams'
                    ]
                  }
                ].map((exp, index) => (
                  <div key={index} className="relative pl-6 border-l-2 border-indigo-100 hover:border-indigo-500 transition-colors group">
                    <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-indigo-500 group-hover:scale-125 transition-transform"></div>
                    <div className="mb-2">
                      <span className="text-sm font-medium text-indigo-500 bg-indigo-50 py-1 px-2 rounded">
                        {exp.period}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-1">{exp.role}</h3>
                    <div className="flex items-center gap-2 text-gray-600 mb-3">
                      <span className="font-medium">{exp.company}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {exp.location}
                      </span>
                    </div>
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, i) => (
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
                {[
                  {
                    period: '2014 - 2018',
                    degree: 'Bachelor of Design',
                    school: 'Design Institute of Technology',
                    location: 'Los Angeles, CA',
                    details: ['Major in Interactive Design', 'Minor in Computer Science', 'Dean\'s List: 2016-2018']
                  }
                ].map((edu, index) => (
                  <div key={index} className="bg-gray-50 p-6 rounded-xl hover:shadow-lg transition-shadow">
                    <div className="mb-2">
                      <span className="text-sm font-medium text-indigo-500 bg-indigo-50 py-1 px-2 rounded">
                        {edu.period}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-1">{edu.degree}</h3>
                    <div className="flex items-center gap-2 text-gray-600 mb-3">
                      <span className="font-medium">{edu.school}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {edu.location}
                      </span>
                    </div>
                    <ul className="space-y-2">
                      {edu.details.map((detail, i) => (
                        <li key={i} className="flex items-start gap-2 text-gray-600">
                          <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2"></div>
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications & Awards */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Award className="w-6 h-6 text-indigo-500" />
                <h2 className="text-2xl font-bold text-gray-800">Certifications & Awards</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  {
                    title: 'Google UX Design Certificate',
                    issuer: 'Google',
                    year: '2023'
                  },
                  {
                    title: 'Design Systems Certification',
                    issuer: 'Design Systems International',
                    year: '2022'
                  },
                  {
                    title: 'Best Design Portfolio Award',
                    issuer: 'Awwwards',
                    year: '2021'
                  },
                  {
                    title: 'Certified Scrum Product Owner',
                    issuer: 'Scrum Alliance',
                    year: '2020'
                  }
                ].map((cert, index) => (
                  <div key={index} className="bg-gray-50 p-4 rounded-lg hover:shadow-md transition-shadow">
                    <h3 className="font-bold text-gray-800">{cert.title}</h3>
                    <div className="flex items-center justify-between text-sm text-gray-600 mt-1">
                      <span>{cert.issuer}</span>
                      <span className="text-indigo-500">{cert.year}</span>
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
};

export default CvTemplate3;