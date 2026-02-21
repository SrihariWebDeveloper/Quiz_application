import React from "react";

const Note = () => {
  return (
    <div>
      <div className="my-2">
        <h2 className="text-center font-bold text-2xl">Quiz App</h2>
      </div>
      <hr />
      <div className="my-2">
        <ol type="1" className="pl-2">
          <li>1.The quiz contains 5 questions.</li>
          <li>2.Each question carries 1 mark.</li>
          <li>3.You will have 10 seconds to answer each question.</li>
          <li>
            4.If you do not answer within the time limit, the system will
            automatically move to the next question.
          </li>
          <li>5.No negative marking for incorrect answers.</li>

          <li>6.Your final score will be displayed at the end.</li>
        </ol>
      </div>
      <div className="flex justify-center items-center my-2">
        <button className="bg-blue-400 text-white p-2 rounded cursor-pointer">
          Start Quiz
        </button>
      </div>
    </div>
  );
};

export default Note;
