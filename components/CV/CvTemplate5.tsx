import React from 'react';
import { Mail, Phone, Linkedin, Github, MapPin, Award, Briefcase, GraduationCap, Code, Languages, Trophy, User, Link } from 'lucide-react';
import Image from 'next/image';

const CvTemplate5 = () => {
  return (
    <div className="max-w-[1000px] mx-auto bg-gray-50">
      {/* Left Sidebar */}
      <div className="grid grid-cols-12">
        <div className="col-span-4 bg-indigo-900 text-white p-8">
          {/* Profile Image */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-32 h-32 rounded-full bg-white mb-4 overflow-hidden">
              <Image 
                src="/avatar/avatar5.jpeg"
                alt="Profile"
                width={150}
                height={150}
                className="w-full h-full object-cover"
              />
            </div>
            <h1 className="text-2xl font-bold">Alexander Wright</h1>
            <h2 className="text-indigo-300 mt-1">Senior Software Engineer</h2>
          </div>

          {/* Contact Info */}
          <div className="space-y-4 mb-8">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-indigo-300" />
              <span className="text-sm">john.doe@email.com</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-indigo-300" />
              <span className="text-sm">(555) 123-4567</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-indigo-300" />
              <span className="text-sm">New York, NY</span>
            </div>
            <div className="flex items-center gap-3">
              <Linkedin className="w-5 h-5 text-indigo-300" />
              <span className="text-sm">linkedin.com/in/johndoe</span>
            </div>
            <div className="flex items-center gap-3">
              <Github className="w-5 h-5 text-indigo-300" />
              <span className="text-sm">github.com/johndoe</span>
            </div>
          </div>

          {/* Skills */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Code className="w-5 h-5 text-indigo-300" />
              Skills
            </h3>
            <div className="space-y-2">
              {[
                { skill: 'React', level: 90 },
                { skill: 'TypeScript', level: 85 },
                { skill: 'Node.js', level: 80 },
                { skill: 'Python', level: 75 },
                { skill: 'AWS', level: 70 },
              ].map((item) => (
                <div key={item.skill}>
                  <div className="flex justify-between text-sm mb-1">
                    <span>{item.skill}</span>
                    <span>{item.level}%</span>
                  </div>
                  <div className="w-full bg-indigo-950 rounded-full h-2">
                    <div 
                      className="bg-indigo-300 h-2 rounded-full" 
                      style={{ width: `${item.level}%` }}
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
              {[
                { lang: 'English', level: 'Native' },
                { lang: 'Spanish', level: 'Professional' },
                { lang: 'French', level: 'Intermediate' },
              ].map((lang) => (
                <div key={lang.lang} className="flex justify-between text-sm">
                  <span>{lang.lang}</span>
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
              Innovative Senior Software Engineer with 8+ years of experience in full-stack development.
              Specialized in building scalable web applications and leading high-performing development teams.
              Passionate about clean code, performance optimization, and emerging technologies.
            </p>
          </section>

          {/* Experience */}
          <section className="mb-8">
            <h3 className="text-2xl font-bold text-indigo-900 mb-4 flex items-center gap-2">
              <Briefcase className="w-6 h-6" />
              Work Experience
            </h3>
            
            <div className="space-y-6">
              <div className="relative pl-6 border-l-2 border-indigo-200 pb-6">
                <div className="absolute w-3 h-3 bg-indigo-500 rounded-full -left-[7px] top-2" />
                <div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-lg font-semibold text-indigo-900">Senior Software Engineer</h4>
                      <div className="text-indigo-600">Tech Company Inc.</div>
                    </div>
                    <div className="text-gray-500 text-sm">2020 - Present</div>
                  </div>
                  <ul className="list-disc ml-4 mt-2 text-gray-600 space-y-1">
                    <li>Led development of microservices architecture serving 1M+ users</li>
                    <li>Implemented CI/CD pipelines reducing deployment time by 60%</li>
                    <li>Mentored junior developers and conducted code reviews</li>
                  </ul>
                </div>
              </div>

              <div className="relative pl-6 border-l-2 border-indigo-200">
                <div className="absolute w-3 h-3 bg-indigo-500 rounded-full -left-[7px] top-2" />
                <div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-lg font-semibold text-indigo-900">Software Engineer</h4>
                      <div className="text-indigo-600">Innovation Labs</div>
                    </div>
                    <div className="text-gray-500 text-sm">2018 - 2020</div>
                  </div>
                  <ul className="list-disc ml-4 mt-2 text-gray-600 space-y-1">
                    <li>Developed React-based web applications</li>
                    <li>Improved application performance by 40%</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Projects */}
          <section className="mb-8">
            <h3 className="text-2xl font-bold text-indigo-900 mb-4 flex items-center gap-2">
              <Link className="w-6 h-6" />
              Featured Projects
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((project) => (
                <div key={project} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                  <h4 className="font-semibold text-indigo-900">Project Name</h4>
                  <p className="text-sm text-gray-600 mt-2">
                    Brief description of the project and your role in it.
                  </p>
                  <div className="flex gap-2 mt-2">
                    <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded">React</span>
                    <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded">Node.js</span>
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
              <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                <div className="flex justify-between">
                  <div>
                    <h4 className="font-semibold text-indigo-900">Master of Science in Computer Science</h4>
                    <div className="text-indigo-600">Stanford University</div>
                  </div>
                  <div className="text-gray-500">2018</div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default CvTemplate5; 