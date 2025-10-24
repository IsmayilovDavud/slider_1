import { useState } from "react";

const Data = [
  {
    id: 1,
    img: "/1.jpg"
  },
  {
    id: 2,
    img: "/2.jpeg"
  },
  {
    id: 3,
    img: "/3.jpeg"
  },
  {
    id: 4,
    img: "/4.jpg"
  }
];

function App() {
  const [index, setIndex] = useState(0);

  const prevSlide = () => {
    setIndex((prev) => (prev === 0 ? Data.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setIndex((prev) => (prev === Data.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="flex justify-center items-center gap-4 h-[100vh]">
      <button onClick={prevSlide}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-skip-back"
        >
          <path d="M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z" />
          <path d="M3 20V4" />
        </svg>
      </button>

      <img
        src={Data[index].img}
        alt={`Slide ${index + 1}`}
        className="w-[1000px] h-[800px] object-cover rounded-lg border-2"
      />

      <button onClick={nextSlide}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-skip-forward"
        >
          <path d="M21 4v16" />
          <path d="M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z" />
        </svg>
      </button>
    </div>
  );
}

export default App;
