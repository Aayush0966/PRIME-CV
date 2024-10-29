import React from 'react';
import { Phone, Mail, MapPin, Globe, Linkedin, Github } from 'lucide-react';
import Image from 'next/image';

const CvTemplate6 = () => {
  return (
    <div className="max-w-[850px] mx-auto min-h-[1100px] bg-white relative overflow-hidden shadow-lg">
      {/* Left Column */}
      <div className="grid grid-cols-12 min-h-[1100px]">
        <div className="col-span-4 bg-gray-800 text-white p-8">
          {/* Profile Image */}
          <div className="w-36 h-36 mx-auto mb-8 rounded-full overflow-hidden border-4 border-white shadow-lg">
            <Image 
              src="/avatar/avatar6.jpeg"
              alt="Profile"
              width={144}
              height={144}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Contact Information */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold tracking-wider mb-4 border-b border-gray-600 pb-2">Contact</h2>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4" />
                <span>+123-456-7890</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4" />
                <span>hello@email.com</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4" />
                <span>123 Anywhere St.</span>
              </div>
              <div className="flex items-center gap-3">
                <Globe className="w-4 h-4" />
                <span>www.portfolio.com</span>
              </div>
              <div className="flex items-center gap-3">
                <Linkedin className="w-4 h-4" />
                <span>linkedin.com/in/shawngarcia</span>
              </div>
              <div className="flex items-center gap-3">
                <Github className="w-4 h-4" />
                <span>github.com/shawngarcia</span>
              </div>
            </div>
          </div>

          {/* Skills */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold tracking-wider mb-4 border-b border-gray-600 pb-2">Technical Skills</h2>
            <div className="space-y-3">
              {[
                { skill: "UI/UX Design", level: 90 },
                { skill: "Figma/Adobe XD", level: 85 },
                { skill: "React/Next.js", level: 80 },
                { skill: "TypeScript", level: 75 },
                { skill: "Node.js", level: 70 },
              ].map((item) => (
                <div key={item.skill} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span>{item.skill}</span>
                    <span>{item.level}%</span>
                  </div>
                  <div className="w-full bg-gray-600 h-1.5 rounded-full">
                    <div 
                      className="bg-white h-1.5 rounded-full transition-all duration-500"
                      style={{ width: `${item.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Soft Skills */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold tracking-wider mb-4 border-b border-gray-600 pb-2">Soft Skills</h2>
            <div className="space-y-2">
              {[
                { skill: "Leadership", rating: 5 },
                { skill: "Communication", rating: 5 },
                { skill: "Problem Solving", rating: 4 },
                { skill: "Team Building", rating: 4 },
                { skill: "Agile/Scrum", rating: 3 },
                { skill: "Time Management", rating: 4 },
              ].map((item) => (
                <div key={item.skill} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span>{item.skill}</span>
                  </div>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, index) => (
                      <div
                        key={index}
                        className={`h-1.5 flex-1 rounded-full ${
                          index < item.rating ? 'bg-white' : 'bg-gray-600'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div>
            <h2 className="text-lg font-semibold tracking-wider mb-4 border-b border-gray-600 pb-2">Languages</h2>
            <div className="space-y-3">
              {[
                { lang: "English", level: "Native" },
                { lang: "German", level: "B1" },
                { lang: "Spanish", level: "A2" },
              ].map((lang) => (
                <div key={lang.lang} className="flex justify-between text-sm">
                  <span>{lang.lang}</span>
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
            <h1 className="text-4xl font-bold tracking-tight mb-1">Isabella Chen</h1>
            <h2 className="text-xl text-gray-500 mb-4">Senior Product Designer</h2>
            <p className="text-gray-600 leading-relaxed">
              Passionate product designer with 5+ years of experience in creating user-centered digital experiences.
              Specialized in combining aesthetic excellence with functional design to deliver impactful solutions.
            </p>
          </div>

          {/* Work Experience */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold tracking-wider mb-4 border-b border-gray-300 pb-2">Work Experience</h2>
            <div className="space-y-6">
              {[
                {
                  company: "Design Masters Inc.",
                  role: "Senior Product Designer",
                  period: "2020 - Present",
                  location: "Sydney, Australia",
                  achievements: [
                    "Led a team of 5 designers in developing user interfaces for enterprise clients",
                    "Increased user engagement by 45% through redesign of core features",
                    "Implemented design system that reduced development time by 30%"
                  ]
                },
                {
                  company: "Purple Snowie",
                  role: "UI/UX Designer",
                  period: "2019 - 2020",
                  location: "Canberra, Australia",
                  achievements: [
                    "Developed creative solutions for client projects",
                    "Enhanced brand visibility through design and interactive media"
                  ]
                }
              ].map((job) => (
                <div key={job.company} className="border-l-2 border-gray-200 pl-4">
                  <h3 className="font-bold text-gray-800">{job.role}</h3>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-600 font-medium">{job.company}</span>
                    <span className="text-sm text-gray-500">{job.period}</span>
                  </div>
                  <p className="text-sm text-gray-500 mb-2">{job.location}</p>
                  <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                    {job.achievements.map((achievement, index) => (
                      <li key={index}>{achievement}</li>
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
              {[
                {
                  title: "E-commerce Redesign",
                  description: "Complete overhaul of major retail platform",
                  tech: ["Figma", "React", "Node.js"],
                  impact: "+125% conversion rate"
                },
                {
                  title: "Banking App UI",
                  description: "Mobile-first banking application design",
                  tech: ["Adobe XD", "Swift", "Firebase"],
                  impact: "4.8/5 user rating"
                }
              ].map((project) => (
                <div key={project.title} className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-bold text-gray-800 mb-1">{project.title}</h3>
                  <p className="text-sm text-gray-600 mb-2">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {project.tech.map((tech) => (
                      <span key={tech} className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <p className="text-sm font-medium text-green-600">{project.impact}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold tracking-wider mb-4">Education</h2>
            <div>
              <h3 className="font-bold">Monash University</h3>
              <p className="text-sm text-gray-600">Bachelor of Business Management, 2015 - 2018</p>
            </div>
          </div>

          {/* Certifications */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold tracking-wider mb-4 border-b border-gray-300 pb-2">Certifications</h2>
            <div className="grid grid-cols-2 gap-4">
              {[
                { name: "Google UX Design Professional Certificate", year: "2023" },
                { name: "AWS Certified Cloud Practitioner", year: "2022" },
                { name: "Scrum Master Professional", year: "2021" },
              ].map((cert) => (
                <div key={cert.name} className="flex justify-between items-center">
                  <span className="text-sm font-medium">{cert.name}</span>
                  <span className="text-sm text-gray-500">{cert.year}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CvTemplate6;
