import React, { useState } from "react";
import ManageWords from "./ManageWords";

export default function Addwords() {
  let token = localStorage.getItem("token");
  const apiUrl = import.meta.env.VITE_API_URL;

  let [from, setFrom] = useState({ eng: "", thai: "" });
  let [refresh, setRefresh] = useState(false); // ✅ ตัวแปรใช้ trigger refresh

  function postData(ev) {
    ev.preventDefault();
    postWords();
  }

  async function postWords() {
    try {
      let res = await fetch(`${apiUrl}create`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authtoken: token,
        },
        body: JSON.stringify(from),
      });

      let data = await res.json();
      console.log(data);

      // รีเซ็ตค่า input หลังจากส่งข้อมูล
      setFrom({ eng: "", thai: "" });

      // ✅ Trigger รีเฟรชตารางหลังจากเพิ่มข้อมูล
      setRefresh((prev) => !prev);
    } catch (error) {
      console.log(error);
    }
  }

  function handleChange(ev) {
    setFrom({ ...from, [ev.target.name]: ev.target.value });
  }

  return (
    <main>
      <div className="w-full  lg:w-2/4 mx-auto p-2">
        <div className="w-full flex justify-center backdrop-blur-sm border-2  border-gray-700 shadow-lg rounded-xl p-12">
          <form onSubmit={postData} className=" flex justify-center items-center  p-4 space-x-2">
            <div  className="space-y-2 sm:space-y-0   sm:flex items-center ">
              <input
                type="text"
                value={from.eng}
                onChange={handleChange}
                name="eng"
                placeholder="add eng word"
                className="border-gray-300 border-2 rounded-xl p-3 focus:border-green-500 focus:ring-2 focus:ring-green-300 transition-shadow shadow-sm hover:shadow-md outline-none"
              />
              <input
                type="text"
                value={from.thai}
                onChange={handleChange}
                name="thai"
                placeholder="add thai word"
                className="border-gray-300 border-2 sm:ml-2 rounded-xl p-3 focus:border-green-500 focus:ring-2 focus:ring-green-300 transition-shadow shadow-sm hover:shadow-md outline-none"
              />
           

            <button
              type="submit"
              className="text-white bg-green-700 ml-2 p-4 rounded-xl transition-all hover:ring-4 hover:bg-gray-800 "
            >
              add words
            </button>
            </div>
          </form>
        </div>
      </div>

      {/* ✅ ส่ง `refresh` ไปให้ ManageWords */}
      <ManageWords refresh={refresh} />
    </main>
  );
}
