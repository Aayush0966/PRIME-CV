import React from 'react'

function CvBox() {
  return (
    <div className="p-6 bg-white rounded-lg shadow-md h-full scrollbar-hide min-h-screen overflow-auto">
      <h2 className="text-2xl text-darkBackground font-bold mb-4">Your CV</h2>
      <div className="h-full border-2 border-dashed border-gray-300 rounded-lg p-4 flex items-center justify-center text-gray-500">
        CV content will be displayed here
      </div>
    </div>
  )
}

export default CvBox
