import React, { useState } from 'react'
import { X } from 'lucide-react';

const App = () => {

  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')

  const [task, setTask] = useState([])

  const submitHandler = (e) => {
    e.preventDefault()
    
    const copyTask = [...task]

    copyTask.push({title, details})

    setTask(copyTask)
    
    

    setTitle('')
    setDetails('')
  }

  const deleteNote = (idx)=> {
    const copyTask = [...task];
    copyTask.splice(idx, 1)
    setTask(copyTask)
  }
  return (
    <div className='min-h-screen lg:flex bg-black text-white p-10 gap-10'>
      
      <form
        onSubmit={(e)=> {
          submitHandler(e)
        }}
        className='flex gap-4 lg:w-1/2 flex-col items-start bg-gray-900 p-8 rounded-2xl border border-gray-700 shadow-lg'
      >
        <h1 className='text-4xl font-bold mb-2'>Add Notes</h1>
        {/* Pehla Input for Heading*/}
        <input
          type="text" 
          placeholder='Enter Notes Heading'
          className='px-5 w-full font-medium py-3 border border-gray-700 bg-black rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500'
          value={title}
          onChange={(e)=>{
            setTitle(e.target.value);
          }}
        />
        {/* Detailed wala Input */}
        <textarea 
          className='px-5 w-full font-medium h-32 py-3 border border-gray-700 bg-black rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500' 
          placeholder='Write Details Here'
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          
        />

        <button 
        className='bg-purple-500 hover:bg-purple-600 active:bg-gray-800 transition font-semibold text-white w-full px-5 py-3 rounded-xl shadow-md'>


        Add Note
        </button>
      
      </form>

      <div className='lg:w-1/2 lg:border-l-2 border-gray-700 p-10 bg-gray-900 rounded-2xl shadow-lg'>
        <h1 className='text-4xl font-bold'>Recent Notes</h1>
        <div className='flex flex-wrap items-start justify-start gap-5 h-[90%] overflow-auto mt-5 pr-2'>
          {task.map(function(elem, idx){
            return <div key={idx} className="flex justify-between flex-col item-start text-gray-800 relative h-52 bg-cover w-40 rounded-xl pt-9 pb-4 px-4 bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')]">
              <div>
                <h3 className='leading-tight text-lg text-black font-bold'>{elem.title}</h3>
              <p className='mt-3 leading-tight text-sm font-medium text-gray-500'>{elem.details}</p>
              </div>
              <button onClick={() => {
                deleteNote(idx)
              }} className='w-full bg-purple-500 curson-pointer active:bg-black py-1 text-xs font-bold text-white rounded-2xl'>Delete</button>
            </div>
            
          })}
        </div>
      </div>
    </div>
  )
}

export default App
