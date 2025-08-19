import React, { useEffect, useState } from "react";
import { MdOutlineRestartAlt } from "react-icons/md";
import { IoMdAddCircleOutline } from "react-icons/io";
import CountUp from "../../compornent/CountUp";
import BoradWords from "./BoradWords";
import { BiLogOutCircle } from "react-icons/bi";
import { VscDebugStart } from "react-icons/vsc";
import { Link } from "react-router-dom";
import { toast } from "sonner"
import { MdOutlineStart } from "react-icons/md";
export default function User() {
  const apiUrl = import.meta.env.VITE_API_URL;
  const [isVisible, setIsVisible] = useState(false);
  let [word, setWord] = useState([]);
  let token = localStorage.getItem("token");

  useEffect(() => {
    getWords();
  }, []);

  async function getWords() {
    try {
      let res = await fetch(`${apiUrl}words`, {
        method: "GET",
        headers: {
          authtoken: token,
        },
      });

      let data = await res.json();
      setWord(data);
    } catch (error) {
      console.log(error);
    }
  }
  function shuffleWords() {
    let shuffled = [...word].sort(() => Math.random() - 0.5);
    setWord(shuffled);
    toast.success("Words random successfully!", {
      duration: 3000, // เวลาหาย (ms)
    });
  }
  
  return (
    <div className="">
     
      {isVisible ? (
        <BoradWords words={word} setIsVisible={setIsVisible} />
      ) : (
        <div className="md:w-2/4 w-full lg:w-1/4 mx-auto rounded-xl  p-12 backdrop-blur-sm border-2 border-gray-700 shadow-lg mb-12">
          <div className="flex justify-center items-center flex-col ">
            <p className="text-4xl text-white font-bold ">Your have</p>
            <CountUp
              from={150}
              to={word.length}
              separator=","
              direction="up"
              duration={1}
              className="count-up-text text-white font-bold text-8xl my-4"
            />
            <p className="text-4xl text-white font-bold">words.</p>
          </div>
        </div>
      )}

      <section className="lg:w-2/4  w-full mx-auto  p-2">
        <div className=" space-x-2 lg:space-x-4  flex rounded-xl  py-12 backdrop-blur-sm border-2 border-gray-700 shadow-lg  justify-center items-center">
          <button
            className="  md:text-xl lg:flex-row flex-col justify-center flex items-center   p-4 rounded-lg bg-gray-800 text-white"
            onClick={() => setIsVisible(true)}
          >
           remember{" "}
            <VscDebugStart className="md:ml-2 text-xl lg:text-3xl text-white" />
          </button>

          <button
            onClick={shuffleWords}
            className="text-base md:text-xl lg:flex    items-center justify-center   p-4 rounded-lg bg-blue-800 text-white"
          >
            random words. <MdOutlineRestartAlt className="lg:w-fit w-full md:ml-2 text-3xl text-center  " />
          </button>
          <Link to="/user/addwords">
            <p className=" text-base md:text-xl lg:flex-row flex-col text-center   p-4 rounded-lg bg-green-800 text-white flex items-center">
              manange words.
              <IoMdAddCircleOutline className="text-white text-3xl md:ml-2" />
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
}
