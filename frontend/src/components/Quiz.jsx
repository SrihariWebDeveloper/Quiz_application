import React from 'react'

const Quiz = ({question,index,questions}) => {
  return (
    <div>
      <div className="my-2 flex justify-between items-center">
        <h2 className="font-bold text-2xl">Quiz App</h2>
        <p className='font-bold'>10:00</p>
      </div>
      <hr />
      <div className="">
        <h2 className='p-2 font-bold space-x-0.5'>{index+1}.{question.question}</h2>
        <div className="">
            <p className='p-2 my-2 w-full border rounded cursor-pointer'>{question.options.A}</p>
            <p className='p-2 my-2 w-full border rounded cursor-pointer'>{question.options.B}</p>
            <p className='p-2 my-2 w-full border rounded cursor-pointer'>{question.options.C}</p>
            <p className='p-2 my-2 w-full border rounded cursor-pointer'>{question.options.D}</p>
        </div>
      </div>
      <div className="flex flex-col justify-center items-center">
       <button className="bg-blue-400 text-white p-2 rounded w-full cursor-pointer">
          Next
        </button>
        <h2>{index+1} out of {questions.length-1}</h2>
      </div>
    </div>
  )
}

export default Quiz
