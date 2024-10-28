import Image from 'next/image';
import React from 'react';

const templates = [
  {
    title: "Professional",
    imageUrl: "/cv/cv1.png"
  },
  {
    title: "Modern",
    imageUrl: "/cv/cv2.png"
  },
  {
    title: "Creative",
    imageUrl: "/cv/cv3.png"
  },
  {
    title: "Executive",
    imageUrl: "/cv/cv4.png"
  },
  {
    title: "Minimal",
    imageUrl: "/cv/cv5.png"
  },
  {
    title: "Corporate",
    imageUrl: "/cv/cv6.png"
  },
  {
    title: "Academic",
    imageUrl: "/cv/cv7.png"
  },
  {
    title: "Technical",
    imageUrl: "/cv/cv8.png"
  }
];

const TemplateSelection = () => {
  return (
    <div className="p-6 max-w-3xl">
      <h1 className="text-3xl font-bold text-blue-500 dark:text-blue-400 mb-2">
        Select Template
      </h1>
      <p className="text-gray-600 dark:text-gray-400 mb-6">
        Feel free to choose a template you believe best suits your resume.
      </p>

      <h2 className="text-gray-700 dark:text-gray-300 mb-4">Select Template</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {templates.map((template, index) => (
          <div
            key={index}
            className="border border-gray-200 dark:border-gray-700 rounded hover:border-blue-500 dark:hover:border-blue-400 cursor-pointer transition-colors duration-200 dark:bg-gray-800"
          >
            <Image
              src={template.imageUrl}
              alt={template.title}
              className="w-full h-auto object-cover"
              width={500}
              height={500}
            />
            <div className="p-2 text-center border-t border-gray-200 dark:border-gray-700">
              <span className="text-sm text-gray-700 dark:text-gray-300">{template.title}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TemplateSelection;
