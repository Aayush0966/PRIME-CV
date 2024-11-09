import React from 'react'
import { Trash2 } from 'lucide-react';

interface ExperienceProps {
    cvData: {
        experience: {
            company: string;
            period: string;
            title: string;
            achievements: string[];
        }[];
    };
    removeExperience: (index: number) => void;
}

const ExistingExperience: React.FC<ExperienceProps> = ({ cvData, removeExperience }) => {
 

    return (
        <div className="space-y-4 mb-6">
            {cvData.experience.map((exp, index) => (
                <div key={index} className="p-4 bg-background dark:bg-darkBackground rounded-lg border border-gray-200 dark:border-gray-800">
                    <div className="flex justify-between items-start">
                        <div className="flex-1">
                            <div className="flex justify-between items-start pr-4">
                                <h3 className="font-semibold text-primary">{exp.company}</h3>
                                <span className="text-sm text-secondary dark:text-gray-400">{exp.period}</span>
                            </div>
                            <p className="text-secondary dark:text-gray-300 font-medium">{exp.title}</p>
                            {exp.achievements.length > 0 && (
                                <ul className="mt-2 space-y-1 text-sm text-secondary dark:text-gray-400">
                                    {exp.achievements.map((achievement, i) => (
                                        <li key={i} className="list-disc ml-4">{achievement}</li>
                                    ))}
                                </ul>
                            )}
                        </div>
                        <button
                            onClick={() => removeExperience(index)}
                            className="p-2 text-gray-500 hover:text-red-500 transition-colors"
                            aria-label="Remove experience"
                        >
                            <Trash2 className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ExistingExperience;