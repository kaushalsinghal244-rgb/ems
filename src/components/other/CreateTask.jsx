import React from 'react'


const CreateTask = () => {

  return (
    <div className=' w-full p-7'>
        <div className="bg-[#1c1c1c] mt-7 rounded">
        <form className="flex flex-wrap w-full items-start justify-between">

          {/* Left Side */}
          <div className="w-1/2">

            <div className="mb-4">
              <h3 className="text-sm text-gray-300 mb-1">
                Task Title
              </h3>

              <input
                type="text"
                placeholder="Make a UI design"
                className="text-sm py-2 px-4 w-4/5 rounded outline-none bg-transparent border border-gray-500 placeholder:text-gray-500"
              />
            </div>

            <div className="mb-4">
              <h3 className="text-sm text-gray-300 mb-1">
                Date
              </h3>

              <input
                type="date"
                className="text-sm py-2 px-4 w-4/5 rounded outline-none bg-transparent border border-gray-500"
              />
            </div>

            <div className="mb-4">
              <h3 className="text-sm text-gray-300 mb-1">
                Assign To
              </h3>

              <input
                type="text"
                placeholder="employee name"
                className="text-sm py-2 px-4 w-4/5 rounded outline-none bg-transparent border border-gray-500 placeholder:text-gray-500"
              />
            </div>

            <div>
              <h3 className="text-sm text-gray-300 mb-1">
                Category
              </h3>

              <input
                type="text"
                placeholder="design, dev, etc"
                className="text-sm py-2 px-4 w-4/5 rounded outline-none bg-transparent border border-gray-500 placeholder:text-gray-500"
              />
            </div>

          </div>

          {/* Right Side */}
          <div className="w-2/5 flex flex-col items-start">

            <h3 className="text-sm text-gray-300 mb-1">
              Description
            </h3>

            <textarea
              rows="10"
              placeholder="Write task details..."
              className="w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent border border-gray-500 resize-none placeholder:text-gray-500"
            ></textarea>

            <button
              className="bg-emerald-500 py-3 hover:bg-emerald-600 px-5 rounded text-sm mt-4 w-full font-medium transition-all duration-200"
            >
              Create Task
            </button>

          </div>

        </form>
      </div>
      
    </div>
  )
}

export default CreateTask

