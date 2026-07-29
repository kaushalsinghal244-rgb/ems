import React from 'react'

const TaskListNumber = () => {
  return (
    <div className='flex justify-between gap-5   mt-10 screen'>
        <div className='w-1/2 bg-red-400 w[45%] p-10 py-6 px-9 rounded-xl'>
        <h2 className='text-3xl   font-semibold'>0</h2>
        <h3 className='text-xl   font-bold '>New task</h3>
        </div>

        <div className='w-1/2 bg-green-400 w[45%] p-10 py-6 px-9 rounded-xl'>
        <h2 className='text-3xl   font-semibold'>3</h2>
        <h3 className='text-xl   font-bold '>New task</h3>
        </div>

        <div className='w-1/2 bg-yellow-400 w[45%] p-10 py-6 px-9 rounded-xl'>
        <h2 className='text-3xl   font-semibold'>2</h2>
        <h3 className='text-xl   font-bold '>New task</h3>
        </div>
          
        <div className='w-1/2 bg-blue-400 w[45%] p-10 py-6 px-9 rounded-xl'>
        <h2 className='text-3xl   font-semibold'>1</h2>
        <h3 className='text-xl  font-bold '>New task</h3>
        </div>
    
    
    </div>
  )
}

export default TaskListNumber 
