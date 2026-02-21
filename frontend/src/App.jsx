import React, { useState } from "react";
import Quiz from "./components/Quiz.jsx";
import Note from "./components/Note.jsx";
import { questions } from "./assets/dummy.js";

const App = () => {
  const [timer, setTimer] = useState(true);
  const [index,setIndex] = useState(0)
  const [question,setQuestion] = useState(questions[index])
  const [correct,setCorrect] = useState(false)
  const [worng,setWorng] = useState(false)

  const setClass = (e,ans) =>{
   
  }

  return (
    <div className="bg-slate-400 min-h-screen flex justify-center items-center">
      <div className="bg-white w-4/12 rounded">
        <div className="p-4">{timer ? <Quiz question={question} questions={questions} index={index} /> : <Note />}</div>
      </div>
    </div>
  );
};

export default App;
