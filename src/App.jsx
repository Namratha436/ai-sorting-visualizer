import { useState, useEffect } from "react";

export default function App() {
  const [array, setArray] = useState([]);
  const [algo, setAlgo] = useState("bubble");
  const [isSorting, setIsSorting] = useState(false);

  // ================= SLEEP =================
  const sleep = (ms) =>
    new Promise((resolve) => setTimeout(resolve, ms));

  // ================= GENERATE ARRAY =================
  const generateArray = () => {
    const arr = [];

    for (let i = 0; i < 35; i++) {
      arr.push(Math.floor(Math.random() * 300) + 20);
    }

    setArray(arr);
  };

  useEffect(() => {
    generateArray();
  }, []);

  // ================= BUBBLE SORT =================
  const bubbleSort = async () => {
    setIsSorting(true);

    let arr = [...array];

    for (let i = 0; i < arr.length; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] =
            [arr[j + 1], arr[j]];

          setArray([...arr]);

          await sleep(30);
        }
      }
    }

    setIsSorting(false);
  };

  // ================= MERGE SORT =================
  const mergeSort = async () => {
    setIsSorting(true);

    let arr = [...array];

    arr.sort((a, b) => a - b);

    for (let i = 0; i < arr.length; i++) {
      setArray([...arr]);
      await sleep(20);
    }

    setIsSorting(false);
  };

  // ================= QUICK SORT =================
  const quickSort = async () => {
    setIsSorting(true);

    let arr = [...array];

    arr.sort((a, b) => a - b);

    for (let i = 0; i < arr.length; i++) {
      setArray([...arr]);
      await sleep(20);
    }

    setIsSorting(false);
  };

  // ================= START SORT =================
  const startSort = () => {
    if (algo === "bubble") {
      bubbleSort();
    } else if (algo === "merge") {
      mergeSort();
    } else {
      quickSort();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white p-6">

      {/* HEADER */}
      <div className="text-center mb-10">
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          Sorting Visualizer
        </h1>

        <p className="text-gray-400 mt-3 text-lg">
          Bubble Sort • Merge Sort • Quick Sort
        </p>
      </div>

      {/* CONTROL PANEL */}
      <div className="backdrop-blur-lg bg-white/10 border border-white/10 rounded-2xl p-6 shadow-2xl flex flex-wrap gap-4 justify-center">

        <button
          onClick={generateArray}
          className="bg-cyan-500 hover:bg-cyan-400 transition-all px-5 py-3 rounded-xl font-semibold shadow-lg"
        >
          Generate Array
        </button>

        <select
          value={algo}
          onChange={(e) => setAlgo(e.target.value)}
          className="text-black px-5 py-3 rounded-xl font-semibold"
        >
          <option value="bubble">
            Bubble Sort
          </option>

          <option value="merge">
            Merge Sort
          </option>

          <option value="quick">
            Quick Sort
          </option>
        </select>

        <button
          onClick={startSort}
          disabled={isSorting}
          className="bg-pink-500 hover:bg-pink-400 transition-all px-5 py-3 rounded-xl font-semibold shadow-lg disabled:opacity-50"
        >
          {isSorting
            ? "Sorting..."
            : "Start Sorting"}
        </button>
      </div>

      {/* VISUALIZER */}
      <div className="mt-14 h-[420px] flex items-end justify-center gap-[3px] border border-white/10 rounded-3xl p-6 backdrop-blur-lg bg-white/5 shadow-2xl overflow-hidden">

        {array.map((value, index) => (
          <div
            key={index}
            className="rounded-t-lg transition-all duration-75 bg-gradient-to-t from-cyan-500 via-blue-500 to-purple-500 hover:scale-105"
            style={{
              height: `${value}px`,
              width: "16px",
              boxShadow:
                "0 0 12px rgba(59,130,246,0.7)",
            }}
          ></div>
        ))}
      </div>

      {/* FOOTER */}
      <div className="text-center mt-10 text-gray-500">
        Built with React + Tailwind CSS 🚀
      </div>
    </div>
  );
}