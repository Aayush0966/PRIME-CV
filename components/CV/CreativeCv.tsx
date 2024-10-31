import React, { forwardRef } from 'react';
import { Palette, Award, Link, Lightbulb, BookOpen, Globe2, Star, MapPin, Mail, Phone, Linkedin, MailCheckIcon } from 'lucide-react';
import { CvData } from './data/CvData';


const CreativeDesignerCv = forwardRef<HTMLDivElement, {cvData: CvData}>(
  ({cvData}, ref) => {
    return (
      <div ref={ref} className="w-[210mm] min-h-[297mm] bg-white mx-auto shadow-lg font-sans relative">
        {/* Unique Header Design with Overlapping Elements */}
        <div className="relative h-72 overflow-hidden">
          {/* Background Elements */}
          <div className="absolute top-0 right-0 w-2/3 h-full bg-purple-600" />
          <div className="absolute top-0 right-0 w-1/2 h-full bg-pink-500 opacity-90 
                         transform -skew-x-12" />
          
          {/* Content Container */}
          <div className="relative h-full px-12 py-10">
            {/* Left Column */}
            <div className="flex gap-8 items-start">
              <div className="w-1/2">
                <h1 className="text-5xl font-bold text-gray-800 leading-tight">
                  {cvData.profile.firstName}
                  <br />
                  {cvData.profile.lastName}
                </h1>
                <div className="w-24 h-1 bg-purple-600 mt-4 mb-4" />
                <h2 className="text-2xl text-gray-700 font-light">
                  {cvData.profile.jobTitle}
                </h2>
              </div>
              
              {/* Right Column - Profile */}
              <div className="w-1/2 text-white pt-8">
                <p className="text-lg leading-relaxed">{cvData.profile.about}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-8 px-12 py-8">
          {/* Main Content */}
          <div className="col-span-8 space-y-10">
            {/* Design Philosophy */}
            <section className="bg-gray-50 p-6 rounded-lg">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center 
                               justify-center">
                  <Star className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-800">Design Philosophy</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                {cvData.profile.philosophy}
              </p>
            </section>

            {/* Expertise Grid */}
            <section>
              <div className="flex items-center gap-3 mb-6">
                <Palette className="w-6 h-6 text-purple-600" />
                <h3 className="text-xl font-bold text-gray-800">Core Competencies</h3>
              </div>
              <div className="grid grid-cols-3 gap-4">
                {cvData.softSkills.map((skill) => (
                  <div key={skill} 
                       className="p-4 bg-white border-l-4 border-purple-600 shadow-sm">
                    <span className="text-gray-800 font-medium">{skill}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Featured Projects */}
            <section>
              <div className="flex items-center gap-3 mb-6">
                <Award className="w-6 h-6 text-purple-600" />
                <h3 className="text-xl font-bold text-gray-800">Selected Works</h3>
              </div>
              <div className="space-y-6">
                {cvData.projects.map((project, i) => (
                  <div key={i} className="bg-white p-6 border-l-4 border-pink-500">
                    <h4 className="text-lg font-semibold text-gray-800 mb-2">
                      {project.title}
                    </h4>
                    <p className="text-gray-600 mb-3">{project.description}</p>
                    <div className="flex gap-2">
                      {project.technologies.map((technology) => (
                        <span key={technology} className="px-3 py-1 bg-gray-100 text-gray-600 text-sm">
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="col-span-4 space-y-8">
            {/* Contact Information */}
            <section className="bg-gray-50 p-6 rounded-lg">
              <div className="flex items-center gap-3 mb-4">
                <Globe2 className="w-5 h-5 text-purple-600" />
                <h3 className="text-lg font-bold text-gray-800">Connect</h3>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-purple-600" />
                  <span className="text-gray-700">{cvData.contact.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MailCheckIcon className="w-4 h-4 text-purple-600" />
                  <span className="text-gray-700">{cvData.contact.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-purple-600" />
                  <span className="text-gray-700">{cvData.contact.address}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Linkedin className="w-4 h-4 text-purple-600" />
                  <a href={cvData.contact.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-purple-600">
                    LinkedIn Profile
                  </a>
                </div>
              </div>
            </section>

            {/* Software Expertise */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <Lightbulb className="w-5 h-5 text-purple-600" />
                <h3 className="text-lg font-bold text-gray-800">Tools & Software</h3>
              </div>
              <div className="space-y-4">
                {cvData.hardSkills.map((skill ) => (
                  <div key={skill} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-700 font-medium">{skill}</span>
                    </div>
                    
                  </div>
                ))}
              </div>
            </section>

            {/* Professional Experience */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <Link className="w-5 h-5 text-purple-600" />
                <h3 className="text-lg font-bold text-gray-800">Experience</h3>
              </div>
              <div className="space-y-4">
                {cvData.experience.map((exp, i) => (
                  <div key={i} className="border-l-2 border-gray-200 pl-4">
                    <p className="font-semibold text-gray-800">{exp.title}</p>
                    <p className="text-purple-600 text-sm">{exp.company}</p>
                    <p className="text-gray-600 text-sm">{exp.period}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Education */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <BookOpen className="w-5 h-5 text-purple-600" />
                <h3 className="text-lg font-bold text-gray-800">Education</h3>
              </div>
              {cvData.education.map((edu, i) => (
                <div key={i} className="border-l-2 border-gray-200 pl-4">
                  <p className="font-semibold text-gray-800">{edu.degree}</p>
                  <p className="text-purple-600 text-sm">{edu.institution}</p>
                  <p className="text-gray-600 text-sm">{edu.period}</p>
                </div>
              ))}
            </section>
          </div>
        </div>
      </div>
    );
  }
);

CreativeDesignerCv.displayName = 'CreativeDesignerCv';

export default CreativeDesignerCv;