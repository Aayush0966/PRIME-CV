import React from 'react';
import { Card } from '@/components/ui/card';
import { forwardRef } from 'react';
import { CvData } from '@/types/CvData';

const ExtraCv = forwardRef<HTMLDivElement, {cvData: CvData}>((props, ref) => {
  const { cvData } = props;

  const professionalStrengths = [...cvData.hardSkills, ...cvData.softSkills];

  return (
    <div ref={ref} className="w-[210mm] bg-white mx-auto shadow-lg">
      {/* Page 1 */}
      <div className="p-8">
        <div className="flex justify-between mb-8">
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-6 text-blue-800">CURRICULUM VITAE</h1>
            <div className="space-y-2">
              <p className="font-bold text-lg text-gray-800">{`${cvData.profile.firstName} ${cvData.profile.lastName}`}</p>
              <p className="text-gray-700">Email: {cvData.contact.email}</p>
              <p className="text-gray-700">Phone: {cvData.contact.phone}</p>
              <p className="text-gray-700">Address: {cvData.contact.address}</p>
            </div>
          </div>
          <div className="w-32 h-40 border-2 border-gray-300">
            <img src={cvData.profile.imageUrl} alt="Profile" className="w-full h-full object-cover" />
          </div>
        </div>

        <Card className="p-6 bg-white mb-8">
          <h2 className="text-xl font-bold mb-4 text-blue-700">CAREER OBJECTIVE</h2>
          <p className="text-sm leading-relaxed text-gray-700">{cvData.profile.about}</p>
        </Card>

        <div className="mb-8">
          <h2 className="text-xl font-bold mb-4 text-blue-700">WORK EXPERIENCE</h2>
          <div className="space-y-6">
            {cvData.experience.map((job, index) => (
              <div key={index} className="border-l-4 border-blue-600 pl-4">
                <h3 className="font-bold text-lg text-gray-800">{job.company}</h3>
                <p className="text-gray-700">{job.title}</p>
                <p className="text-sm text-gray-600">{job.period}</p>
                {job.achievements && (
                  <ul className="list-disc ml-4 mt-2 text-sm">
                    {job.achievements.map((achievement, idx) => (
                      <li key={idx} className="text-gray-700">{achievement}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
       <div className="page-break"></div>
      </div>
      <div className="p-8">
      <div className="mb-8">
          <h2 className="text-xl font-bold mb-4 text-blue-700">PROFESSIONAL STRENGTH</h2>
          <ul className="list-disc ml-4 space-y-2">
            {professionalStrengths.map((strength, index) => (
              <li key={index} className="text-gray-700">{strength}</li>
            ))}
          </ul>
        </div>
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-4 text-blue-700">ACADEMIC QUALIFICATION</h2>
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="border p-2 text-left text-gray-800">Period</th>
                <th className="border p-2 text-left text-gray-800">Institution</th>
                <th className="border p-2 text-left text-gray-800">Degree</th>
                <th className="border p-2 text-left text-gray-800">GPA</th>
              </tr>
            </thead>
            <tbody>
              {cvData.education.map((edu, index) => (
                <tr key={index}>
                  <td className="border p-2 text-gray-700">{edu.period}</td>
                  <td className="border p-2 text-gray-700">{edu.institution}</td>
                  <td className="border p-2 text-gray-700">{edu.degree || '-'}</td>
                  <td className="border p-2 text-gray-700">{edu.gpa || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mb-8">
          <h2 className="text-xl font-bold mb-4 text-blue-700">LANGUAGES</h2>
          <ul className="list-disc ml-4 space-y-2">
            {cvData.languages.map((lang, index) => (
              <li key={index} className="text-gray-700">
                {lang.name} - {lang.level}
              </li>
            ))}
          </ul>
        </div>
        <div className="page-break"></div>
      </div>
      <div className='p-8'>
      <div className="mb-8">
          <h2 className="text-xl font-bold mb-4 text-blue-700">REFERENCES</h2>
          <div className="grid grid-cols-2 gap-4">
            {cvData.references.map((ref, index) => (
              <div key={index} className="border p-4 rounded">
                <p className="font-bold text-gray-800">{ref.name}</p>
                <p className="text-gray-700">{ref.position}</p>
                <p className="text-sm text-gray-600">Phone: {ref.phone}</p>
                <p className="text-sm text-gray-600">Email: {ref.email}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-700">
            Hereby, I promise that all the above information is true, and I am ready to work in your company
            according to your company's rules and regulations.
          </p>
          <div className="mt-4 text-right">
            <p className="font-bold text-gray-800">{`${cvData.profile.firstName} ${cvData.profile.lastName}`}</p>
          </div>
        </div>
      </div>
    </div>
  );
});

ExtraCv.displayName = 'ExtraCv';
export default ExtraCv;