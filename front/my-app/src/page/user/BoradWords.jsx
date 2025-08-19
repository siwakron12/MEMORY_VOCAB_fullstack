import React, { useEffect, useState } from "react";
import { MdNavigateNext, MdNavigateBefore } from "react-icons/md";
import { AiOutlineCheckCircle } from "react-icons/ai";
import { CiCircleRemove } from "react-icons/ci";
import { Progress } from "@/components/ui/progress"

import { toast } from "sonner"



export default function BoardWords({ setIsVisible, words }) {
  let [word, setWord] = useState([{ eng: "wait" }]);
  let [index, setIndex] = useState(0);
  const [checked, setChecked] = useState(false);
  let [answer, setAnswer] = useState("");
  let [result, setResult] = useState("");
  let maxIndex = word.length-1
  let preCent = (index/maxIndex)*100
  useEffect(() => {
    setWord(words?.length > 0 ? words : [{ eng: "0" }]); // ป้องกัน words เป็น undefined
    setIndex(0);
  }, [words]);

  function next() {
    if (index < word.length - 1) {
      setIndex((prev) => prev + 1);
      setResult("");
      setAnswer("")
    }
  }

  function back() {
    if (index > 0) {
      setIndex((prev) => prev - 1);
      setResult("");
      setAnswer("")
    }
  }

  function checkAnswer(ev) {
     ev.preventDefault()
    if (answer === word[index].thai) {
      setResult("")
      toast.success("correct", {
           duration: 3000, // เวลาหาย (ms)
         });
      if(index===word.length-1) return 
      setIndex(index+1)
      setAnswer("")
    } else {
      setResult("not correct");
    }
  }

  return (
    <div className="p-2 lg:w-2/4 mx-auto flex flex-col justify-center mt-4 transition-all">
      <div className="relative bg-white h-[455px] rounded-xl flex justify-center items-center overflow-hidden flex-col">
        <button
          onClick={() => setIsVisible(false)}
          className="absolute top-2 right-4 text-3xl text-gray-500 hover:text-red-500"
        >
          ✕
        </button>
        {checked ? (
          <h2 className="text-6xl font-bold text-center">{word[index]?.thai || "?"}</h2>
        ) : (
          <h2 className="text-6xl font-bold text-center">{word[index]?.eng || "?"}</h2>
        )}

        <label htmlFor="" className="flex space-x-2 mt-4">
          <input
            type="checkbox"
            checked={checked}
            onChange={(e) => setChecked(e.target.checked)}
            className="w-5 h-5 border-gray-400"
          />
          <p className="text-gray-500">translate to thai</p>
        </label>

        <label htmlFor="" className="mt-4 ">
           <form action="" onSubmit={checkAnswer} className="flex items-center">
           <input
            type="text"
            className="ml-2 border-gray-300 border-2 rounded-xl p-3 focus:border-green-500 focus:ring-2 focus:ring-green-300 transition-shadow shadow-sm hover:shadow-md outline-none"
            value={answer}
            onChange={(ev) => setAnswer(ev.target.value)}
          />
          <button
           type="submit"
            className="hover:bg-gray-600 transition-all font-bold bg-blue-600 border-2 p-2 ml-2 mr-2 rounded-lg text-white"
          >
            check answer
          </button>
        
           </form>
        
         
         
          {result === "correct" ? (
            <div className="flex items-center justify-center mt-4">
              <AiOutlineCheckCircle className="text-green-600 text-6xl mt-1.5" />
              <span className="text-2xl ml-1.5 text-green-600">correct</span>
            </div>
          ) : result === "not correct" ? (
            <div className="flex items-center justify-center mt-4">
              <CiCircleRemove className="text-red-600 text-4xl mt-1.5" />
              <span className="text-2xl ml-1.5 text-red-600">not correct</span>
            </div>
          ) : (
            <></>
          )}
        </label>
      </div>
      <Progress className="bg-gray-400  my-2" value={preCent} />
      <section className="text-white items-center my-4 pb-4 flex justify-center space-x-4">
        <button onClick={back} disabled={index === 0}>
          <MdNavigateBefore className={`text-4xl bg-white rounded-full text-black ${index === 0 ? "opacity-50 cursor-not-allowed" : ""}`} />
        </button>
        <p className="text-white text-xl">
          {index + 1}/{word.length}
        </p>
        <button onClick={next} disabled={index >= word.length - 1}>
          <MdNavigateNext className={`text-4xl bg-white rounded-full text-black ${index >= word.length - 1 ? "opacity-50 cursor-not-allowed" : ""}`} />
        </button>
        
      </section>
    </div>
  );
}
