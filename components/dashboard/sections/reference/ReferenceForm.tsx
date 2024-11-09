import React from 'react'

const ReferenceForm = ({ reference, onChange }: {
    reference: {
      name: string;
      position: string;
      phone: string;
      email: string;
    },
    onChange: (name: string, value: string) => void
  }) => (
    <div className="space-y-4 p-4 sm:p-6 bg-background dark:bg-darkBackground rounded-lg border border-gray-200 dark:border-gray-800">
      <h2 className="text-lg font-semibold text-primary">Add New Reference</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6">
        <div className="w-full">
          <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
            Name
          </label>
          <input
            type="text"
            name="name"
            value={reference.name}
            onChange={(e) => onChange('name', e.target.value)}
            className="w-full px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="Reference name"
          />
        </div>
  
        <div className="w-full">
          <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
            Position
          </label>
          <input
            type="text"
            name="position"
            value={reference.position}
            onChange={(e) => onChange('position', e.target.value)}
            className="w-full px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="Position/Title"
          />
        </div>
  
        <div className="w-full">
          <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
            Phone
          </label>
          <input
            type="tel"
            name="phone"
            value={reference.phone}
            onChange={(e) => onChange('phone', e.target.value)}
            className="w-full px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="Contact number"
          />
        </div>
  
        <div className="w-full">
          <label className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1">
            Email
          </label>
          <input
            type="email"
            name="email"
            value={reference.email}
            onChange={(e) => onChange('email', e.target.value)}
            className="w-full px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="Email address"
          />
        </div>
      </div>
    </div>
  );

export default ReferenceForm