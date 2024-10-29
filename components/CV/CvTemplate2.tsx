import React from 'react';
import Image from 'next/image'

const CvTemplate2 = () => {
  return (
    <div className="max-w-[850px] mx-auto p-8 bg-[#f4f0f1]">
      <div className="flex bg-white border border-gray-200">
        {/* Left Column - with light gray border */}
        <div className="w-[300px] border-r border-gray-200 p-6 bg-white">
          {/* Profile Image */}
          <div className="mb-8">
            <Image 
              src="/avatar/avatar2.jpeg"
              alt="Profile"
              width={300}
              height={300}
              className="w-full object-cover border border-gray-200"
            />
          </div>

          {/* Contact Info with modified icons and spacing */}
          <div className="space-y-1.5 mb-8 text-gray-700">
            <div className="flex items-center gap-2 text-sm">
              <span className="w-5">📱</span>
              <span>+123-456-7890</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="w-5">✉️</span>
              <span>hello@reallygreatsite.com</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="w-5">🌐</span>
              <span>www.reallygreatsite.com</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="w-5">📍</span>
              <span>123 Anywhere St., Any</span>
            </div>
          </div>

          {/* Education with refined spacing */}
          <div className="mb-8">
            <h2 className="text-[15px] font-semibold mb-3">Education</h2>
            <div className="space-y-3">
              <div>
                <h3 className="text-sm font-medium text-gray-800">Bachelor of Design</h3>
                <p className="text-sm text-gray-600">Wardiere University</p>
                <p className="text-sm text-gray-600">2006 - 2008</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-800">Bachelor of Design</h3>
                <p className="text-sm text-gray-600">Wardiere University</p>
                <p className="text-sm text-gray-600">2006 - 2008</p>
              </div>
            </div>
          </div>

          {/* Expertise with exact spacing */}
          <div className="mb-8">
            <h2 className="text-[15px] font-semibold mb-3">Expertise</h2>
            <div className="space-y-1.5">
              <p className="text-sm text-gray-700">Branding</p>
              <p className="text-sm text-gray-700">Copywriting</p>
              <p className="text-sm text-gray-700">Digital Marketing</p>
              <p className="text-sm text-gray-700">SEO</p>
            </div>
          </div>

          {/* Language with consistent styling */}
          <div>
            <h2 className="text-[15px] font-semibold mb-3">Language</h2>
            <div className="space-y-1.5">
              <p className="text-sm text-gray-700">English</p>
              <p className="text-sm text-gray-700">French</p>
            </div>
          </div>
        </div>

        {/* Right Column - with top gray banner */}
        <div className="flex-1">
          {/* Header with light gray background */}
          <div className="bg-[#f4f0f1] p-6 border-b border-gray-200">
            <h1 className="text-2xl font-bold tracking-wide mb-1">SOPHIA MARTINEZ</h1>
            <p className="text-sm text-gray-600">Graphics Designer</p>
          </div>

          {/* Content area with proper padding */}
          <div className="p-6 space-y-6">
            {/* Profile */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-gray-600">👤</span>
                <h2 className="text-[15px] font-semibold">Profile</h2>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat.
              </p>
            </div>

            {/* Work Experience with refined timeline */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-gray-600">💼</span>
                <h2 className="text-[15px] font-semibold">Work Experience</h2>
              </div>
              <div className="space-y-4">
                {[
                  {year: '2023', company: 'Ginyard International Co.'},
                  {year: '2019', company: 'Arowwai Industries'},
                  {year: '2017', company: 'Ginyard International Co.'},
                  {year: '2017', company: 'Arowwai Industries'}
                ].map((job, index) => (
                  <div key={index} className="relative pl-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-sm font-medium text-gray-800">Product Design Manager</h3>
                        <p className="text-sm text-gray-600">{job.company}</p>
                      </div>
                      <span className="text-sm text-gray-600">{job.year}</span>
                    </div>
                    <ul className="mt-2 text-sm text-gray-600 list-disc pl-4">
                      <li>Working with the wider development team</li>
                      <li>Manage website design, content, and SEO Marketing</li>
                      <li>Branding and logo Design</li>
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* References with exact styling */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-gray-600">👥</span>
                <h2 className="text-[15px] font-semibold">References</h2>
              </div>
              <div className="grid grid-cols-2 gap-6">
                {[
                  {name: 'Bailey Dupont', email: 'hello@reallygreatsite.com'},
                  {name: 'Harumi Kobayashi', email: 'hello@reallygreatsite.com'}
                ].map((ref, index) => (
                  <div key={index}>
                    <h3 className="text-sm font-medium text-gray-800">{ref.name}</h3>
                    <p className="text-sm text-gray-600">Wardiere Inc. / CEO</p>
                    <p className="text-sm text-gray-600">Email: {ref.email}</p>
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

export default CvTemplate2;