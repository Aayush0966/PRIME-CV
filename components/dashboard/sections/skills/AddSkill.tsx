import { Plus } from 'lucide-react'

function AddSkill({handleSubmit, type}: {handleSubmit: (e: React.FormEvent<HTMLFormElement>, type: string) => void, type: string}) {

    const placeholder = (type === 'hardSkills')? 'Enter hard skills separated by commas (e.g., Docker, AWS, MongoDB)' : 'Enter soft skills separated by commas (e.g., Leadership, Communication)'

  return (
    <div className="p-3 sm:p-4 bg-background dark:bg-darkBackground rounded-lg border border-gray-200 dark:border-gray-800 mb-4">
    <h2 className="text-md sm:text-lg font-semibold text-primary mb-2 sm:mb-3">Add New {(type === 'hardSkills')? 'Hard' : 'Soft'} Skill</h2>
    <form onSubmit={(e) => handleSubmit(e, type)} data-type={type} className="space-y-3 sm:space-y-4">
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          name={type}
          className="w-full sm:flex-1 px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-xs sm:text-sm text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent"
          placeholder={placeholder}
        />
        <button
          type="submit"
          className="px-4 py-2 bg-primary text-white rounded-md hover:bg-lightAccent transition-colors flex items-center justify-center text-xs sm:text-sm"
        >
          <Plus className="w-3 sm:w-4 h-3 sm:h-4 mr-1 sm:mr-2" />
          Add {(type === 'hardSkills')? 'Hard Skills' : 'Soft Skills' }
        </button>
      </div>
    </form>
  </div>  )
}

export default AddSkill