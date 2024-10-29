import React from 'react';
import { Mail, Phone, Linkedin, MapPin, Award, Briefcase, GraduationCap, Code, Languages, Trophy } from 'lucide-react';
import Image from 'next/image';

const CvTemplate4 = () => {
  return (
    <div className="max-w-[850px] mx-auto p-8 bg-white shadow-lg">
      {/* Header Section */}
      <header className="border-b-2 border-gray-300 pb-6">
        <h1 className="text-4xl font-bold text-gray-800">Emma Thompson</h1>
        <h2 className="text-2xl text-blue-600 mt-1">Senior Software Engineer</h2>
        
        <div className="flex flex-wrap gap-6 mt-4 text-gray-600">
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4" /> john.doe@email.com
          </div>
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4" /> (555) 123-4567
          </div>
          <div className="flex items-center gap-2">
            <Linkedin className="w-4 h-4" /> linkedin.com/in/johndoe
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" /> New York, NY
          </div>
        </div>
      </header>

      {/* Summary Section */}
      <section className="mt-8">
        <div className="flex items-center gap-2 mb-4">
          <Award className="w-5 h-5 text-blue-600" />
          <h3 className="text-xl font-semibold text-gray-800">Professional Summary</h3>
        </div>
        <p className="text-gray-600 leading-relaxed">
          Results-driven Senior Software Engineer with 8+ years of expertise in full-stack development,
          specializing in React, Node.js, and cloud technologies. Proven track record of
          delivering scalable solutions and leading high-performing teams in fast-paced environments.
          Passionate about clean code, performance optimization, and mentoring junior developers.
        </p>
      </section>

      {/* Experience Section */}
      <section className="mt-8">
        <div className="flex items-center gap-2 mb-4">
          <Briefcase className="w-5 h-5 text-blue-600" />
          <h3 className="text-xl font-semibold text-gray-800">Work Experience</h3>
        </div>
        
        <div className="mb-6">
          <div className="flex justify-between items-start">
            <div>
              <h4 className="font-semibold text-gray-800">Senior Software Engineer</h4>
              <div className="text-blue-600">Tech Company Inc.</div>
            </div>
            <div className="text-gray-600">2020 - Present</div>
          </div>
          <ul className="list-disc ml-5 mt-2 text-gray-600 space-y-1">
            <li>Led development of microservices architecture serving 1M+ users</li>
            <li>Implemented CI/CD pipelines reducing deployment time by 60%</li>
            <li>Mentored junior developers and conducted code reviews</li>
            <li>Optimized application performance resulting in 40% faster load times</li>
          </ul>
        </div>

        <div className="mb-6">
          <div className="flex justify-between items-start">
            <div>
              <h4 className="font-semibold text-gray-800">Software Engineer</h4>
              <div className="text-blue-600">Innovation Labs</div>
            </div>
            <div className="text-gray-600">2018 - 2020</div>
          </div>
          <ul className="list-disc ml-5 mt-2 text-gray-600 space-y-1">
            <li>Developed and maintained multiple React-based web applications</li>
            <li>Implemented responsive designs and cross-browser compatibility</li>
            <li>Collaborated with UX team to improve user experience</li>
          </ul>
        </div>
      </section>

      {/* Skills Section */}
      <section className="mt-8">
        <div className="flex items-center gap-2 mb-4">
          <Code className="w-5 h-5 text-blue-600" />
          <h3 className="text-xl font-semibold text-gray-800">Technical Skills</h3>
        </div>
        <div className="space-y-3">
          <div>
            <h4 className="font-medium text-gray-700 mb-2">Programming Languages & Frameworks</h4>
            <div className="flex flex-wrap gap-2">
              {['React', 'TypeScript', 'Node.js', 'Python', 'JavaScript'].map((skill) => (
                <span key={skill} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm">
                  {skill}
                </span>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-medium text-gray-700 mb-2">Tools & Technologies</h4>
            <div className="flex flex-wrap gap-2">
              {['AWS', 'Docker', 'MongoDB', 'Git', 'REST APIs', 'GraphQL', 'CI/CD'].map((skill) => (
                <span key={skill} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="mt-8">
        <div className="flex items-center gap-2 mb-4">
          <Trophy className="w-5 h-5 text-blue-600" />
          <h3 className="text-xl font-semibold text-gray-800">Certifications</h3>
        </div>
        <ul className="space-y-2 text-gray-600">
          <li>AWS Certified Solutions Architect - Professional</li>
          <li>Google Cloud Professional Developer</li>
          <li>MongoDB Certified Developer</li>
        </ul>
      </section>

      {/* Education Section */}
      <section className="mt-8">
        <div className="flex items-center gap-2 mb-4">
          <GraduationCap className="w-5 h-5 text-blue-600" />
          <h3 className="text-xl font-semibold text-gray-800">Education</h3>
        </div>
        <div className="flex justify-between items-start mb-4">
          <div>
            <h4 className="font-semibold text-gray-800">Master of Science in Computer Science</h4>
            <div className="text-blue-600">Stanford University</div>
          </div>
          <div className="text-gray-600">2018</div>
        </div>
        <div className="flex justify-between items-start">
          <div>
            <h4 className="font-semibold text-gray-800">Bachelor of Science in Computer Science</h4>
            <div className="text-blue-600">University of California, Berkeley</div>
          </div>
          <div className="text-gray-600">2016</div>
        </div>
      </section>

      {/* Languages Section */}
      <section className="mt-8">
        <div className="flex items-center gap-2 mb-4">
          <Languages className="w-5 h-5 text-blue-600" />
          <h3 className="text-xl font-semibold text-gray-800">Languages</h3>
        </div>
        <div className="flex flex-wrap gap-4 text-gray-600">
          <span>English (Native)</span>
          <span>Spanish (Professional)</span>
          <span>Mandarin (Conversational)</span>
        </div>
      </section>
    </div>
  );
};

export default CvTemplate4;