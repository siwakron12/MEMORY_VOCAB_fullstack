import React, { useEffect, useState } from "react";

export default function ManageWords({ refresh }) {
  const apiUrl = import.meta.env.VITE_API_URL;
  let token = localStorage.getItem("token");
  let [dataEdit, setDataEdit] = useState({ eng: "", thai: "", id: 0 });
  let [word, setWord] = useState([]);

  // Pagination State
  let [currentPage, setCurrentPage] = useState(1);
  let wordsPerPage = 10; // จำนวนคำต่อหน้า

  useEffect(() => {
    getWords();
  }, [refresh]);

  async function getWords() {
    try {
      let res = await fetch(`${apiUrl}words`, {
        method: "GET",
        headers: { authtoken: token },
      });

      let data = await res.json();
      setWord(data);
    } catch (error) {
      console.log(error);
    }
  }

  async function deleteWords(id) {
    try {
      await fetch(`${apiUrl}delete/${id}`, {
        method: "DELETE",
        headers: { authtoken: token },
      });
      getWords();
    } catch (error) {
      console.log(error);
    }
  }

  function editWord(item) {
    setDataEdit({ eng: item.eng, thai: item.thai, id: item.id });
  }

  async function postEdit(ev) {
    ev.preventDefault();
    try {
      let res = await fetch(`${apiUrl}edit/${dataEdit.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          authtoken: token,
        },
        body: JSON.stringify({ eng: dataEdit.eng, thai: dataEdit.thai }),
      });

      if (res.ok) {
        setDataEdit({ eng: "", thai: "", id: 0 });
        getWords();
      }
    } catch (error) {
      console.log(error);
    }
  }

  function onChangeEdit(ev) {
    setDataEdit({ ...dataEdit, [ev.target.name]: ev.target.value });
  }

  // Pagination Logic
  const indexOfLastWord = currentPage * wordsPerPage;
  const indexOfFirstWord = indexOfLastWord - wordsPerPage;
  const currentWords = word.slice(indexOfFirstWord, indexOfLastWord);
  const totalPages = Math.ceil(word.length / wordsPerPage);

  function nextPage() {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  }

  function prevPage() {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  }

  return (
    <section className="mx-auto w-full lg:w-3/4 mt-4">
      <div className="w-full backdrop-blur-sm border-2 border-gray-700 shadow-lg rounded-xl p-4 lg:p-8">
        <h2 className="text-white text-4xl mb-4 text-center font-bold">
          Manage Words
        </h2>
        {dataEdit.id > 0 ? (
          <div>
            <form onSubmit={postEdit} className="justify-center sm:flex items-center">
              <p className="text-white text-xl mx-2">eng word</p>
              <input
                name="eng"
                className="border-gray-300 border-2 rounded-xl p-3"
                onChange={onChangeEdit}
                value={dataEdit.eng}
                type="text"
              />
              <p className="text-white text-xl mx-2">thai word</p>
              <input
                name="thai"
                className="border-gray-300 border-2 rounded-xl p-3"
                onChange={onChangeEdit}
                value={dataEdit.thai}
                type="text"
              />
              <button type="submit" className="bg-blue-600 text-white p-4 rounded-xl ml-4 font-bold">
                edit
              </button>
            </form>
          </div>
        ) : (
          <div className="w-full overflow-auto">
            <table className="w-full text-white border-collapse border-spacing-0 border border-gray-500">
              <thead>
                <tr className="bg-gray-700">
                  <th className="border hidden sm:table-cell border-gray-500 px-4 py-2">#</th>
                  <th className="border border-gray-500 px-4 py-2">English</th>
                  <th className="border border-gray-500 px-4 py-2">Thai</th>
                  <th className="border border-gray-500 px-4 py-2">Delete</th>
                  <th className="border border-gray-500 px-4 py-2">Edit</th>
                </tr>
              </thead>
              <tbody>
                {currentWords.length > 0 ? (
                  currentWords.map((item, index) => (
                    <tr key={index} className="text-center bg-gray-800">
                      <td className="hidden sm:table-cell border border-gray-500 px-4 py-2">
                        {indexOfFirstWord + index + 1}
                      </td>
                      <td className="border border-gray-500 px-4 py-2">{item.eng}</td>
                      <td className="border border-gray-500 px-4 py-2">{item.thai}</td>
                      <td className="border border-gray-500 px-4 py-2">
                        <button className="bg-red-600 p-2 rounded-lg" onClick={() => deleteWords(item.id)}>
                          ลบ
                        </button>
                      </td>
                      <td className="border border-gray-500 px-4 py-2">
                        <button className="bg-blue-600 p-2 rounded-lg" onClick={() => editWord(item)}>
                          แก้ไข
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="text-center py-4 text-gray-400 w-full">
                      No words found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

            {/* Pagination Controls */}
            <div className="flex justify-center items-center gap-4 mt-8 text-white">
              <button
                className={`p-2 rounded-lg ${currentPage === 1 ? "bg-gray-500 cursor-not-allowed" : "bg-blue-600"}`}
                onClick={prevPage}
                disabled={currentPage === 1}
              >
                prev
              </button>
              <span className="text-lg">
                {currentPage} of {totalPages}
              </span>
              <button
                className={`p-2 rounded-lg ${currentPage === totalPages ? "bg-gray-500 cursor-not-allowed" : "bg-blue-600"}`}
                onClick={nextPage}
                disabled={currentPage === totalPages}
              >
               next
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
