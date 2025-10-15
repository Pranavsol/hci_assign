import React, { useState, useEffect, useRef } from "react";
import { Sun, Moon, ZoomIn, ZoomOut, RotateCcw } from "lucide-react";

const questions = [
  {
    id: 1,
    question: "Does the following x-ray image contain a gun?",
    image: "/images/image1.png",
    options: ["Yes", "No"],
  },
  {
    id: 2,
    question: "Does the following x-ray image contain a weapon?",
    image: "/images/image2.jpg",
    options: ["Yes", "No"],
  },
  {
    id: 3,
    question: "Does the following x-ray image contain a knife?",
    image: "/images/image3.png",
    options: ["Yes", "No"],
  },
  {
    id: 4,
    question: "Does the following x-ray image contain a weapon?",
    image: "/images/image4.png",
    options: ["Yes", "No"],
  },
  {
    id: 5,
    question: "Does the following x-ray image contain a weapon?",
    image: "/images/image5.jpg",
    options: ["Yes", "No"],
  },
];

export default function TSAApp() {
  const [theme, setTheme] = useState("light");
  const [timeLeft, setTimeLeft] = useState(8);
  const [selected, setSelected] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const imageRef = useRef(null);

  const currentQuestion = questions[currentIndex];

  useEffect(() => {
    if (timeLeft > 0 && !isSubmitted) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !isSubmitted) {
      handleNext();
    }
  }, [timeLeft, isSubmitted]);

  const handleNext = () => {
    setIsSubmitted(true);
    setTimeout(() => {
      if (currentIndex < questions.length - 1) {
        setCurrentIndex(currentIndex + 1);
        setTimeLeft(8);
        setSelected(null);
        setIsSubmitted(false);
        resetZoom();
      } else {
        alert("Test completed!");
      }
    }, 500);
  };

  const resetZoom = () => {
    setZoom(1);
    setPosition({ x: 0, y: 0 });
  };

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(prev + 0.5, 4));
  };

  const handleZoomOut = () => {
    setZoom((prev) => Math.max(prev - 0.5, 1));
    if (zoom <= 1.5) {
      setPosition({ x: 0, y: 0 });
    }
  };

  const handleMouseDown = (e) => {
    if (zoom > 1) {
      setIsDragging(true);
      setDragStart({
        x: e.clientX - position.x,
        y: e.clientY - position.y,
      });
    }
  };

  const handleMouseMove = (e) => {
    if (isDragging && zoom > 1) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const isDark = theme === "dark";

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-center p-4 transition-colors duration-300 ${
        isDark ? "bg-gray-900" : "bg-gradient-to-br from-blue-50 to-indigo-50"
      }`}
    >
      <div
        className={`w-full max-w-2xl rounded-3xl shadow-2xl p-8 transition-colors duration-300 ${
          isDark ? "bg-gray-800" : "bg-white"
        }`}
      >
        <div className="flex justify-between items-center mb-6">
          <h1
            className={`text-2xl font-bold ${
              isDark ? "text-white" : "text-gray-800"
            }`}
          >
            TSA X-Ray Practice Test
          </h1>
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-full transition-all duration-300 ${
              isDark
                ? "bg-gray-700 hover:bg-gray-600 text-yellow-400"
                : "bg-gray-100 hover:bg-gray-200 text-gray-700"
            }`}
            aria-label="Toggle theme"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        <div
          className={`w-full rounded-full h-3 mb-4 ${
            isDark ? "bg-gray-700" : "bg-gray-200"
          }`}
        >
          <div
            className="bg-gradient-to-r from-blue-400 to-blue-600 h-3 rounded-full transition-all duration-300 shadow-lg"
            style={{ width: `${(timeLeft / 8) * 100}%` }}
          ></div>
        </div>

        <div className="flex justify-between items-center mb-4">
          <p
            className={`font-semibold text-lg ${
              isDark ? "text-gray-300" : "text-gray-700"
            }`}
          >
            Time left: <span className="text-blue-500">{timeLeft}s</span>
          </p>
          <p
            className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}
          >
            Question {currentIndex + 1} / {questions.length}
          </p>
        </div>

        <h2
          className={`font-semibold text-lg mb-4 ${
            isDark ? "text-white" : "text-gray-800"
          }`}
        >
          {currentQuestion.question}
        </h2>

        <div
          className={`relative overflow-hidden rounded-2xl border-2 mb-4 ${
            isDark
              ? "border-gray-700 bg-gray-900"
              : "border-gray-200 bg-gray-50"
          }`}
          style={{ height: "400px" }}
        >
          <img
            ref={imageRef}
            src={currentQuestion.image}
            alt="X-Ray"
            className={`w-full h-full object-contain transition-transform ${
              isDragging
                ? "cursor-grabbing"
                : zoom > 1
                  ? "cursor-grab"
                  : "cursor-default"
            }`}
            style={{
              transform: `scale(${zoom}) translate(${position.x / zoom}px, ${position.y / zoom}px)`,
            }}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            draggable={false}
          />

          <div className="absolute top-4 right-4 flex flex-col gap-2">
            <button
              onClick={handleZoomIn}
              disabled={zoom >= 4}
              className={`p-2 rounded-lg shadow-lg transition-all duration-200 ${
                isDark
                  ? "bg-gray-800 hover:bg-gray-700 text-white"
                  : "bg-white hover:bg-gray-50 text-gray-700"
              } disabled:opacity-50`}
              aria-label="Zoom in"
            >
              <ZoomIn size={20} />
            </button>
            <button
              onClick={handleZoomOut}
              disabled={zoom <= 1}
              className={`p-2 rounded-lg shadow-lg transition-all duration-200 ${
                isDark
                  ? "bg-gray-800 hover:bg-gray-700 text-white"
                  : "bg-white hover:bg-gray-50 text-gray-700"
              } disabled:opacity-50`}
              aria-label="Zoom out"
            >
              <ZoomOut size={20} />
            </button>
            <button
              onClick={resetZoom}
              className={`p-2 rounded-lg shadow-lg transition-all duration-200 ${
                isDark
                  ? "bg-gray-800 hover:bg-gray-700 text-white"
                  : "bg-white hover:bg-gray-50 text-gray-700"
              }`}
              aria-label="Reset zoom"
            >
              <RotateCcw size={20} />
            </button>
          </div>
        </div>

        <div className="space-y-3 mb-6">
          {currentQuestion.options.map((option) => (
            <label
              key={option}
              className={`flex items-center space-x-3 p-4 rounded-xl cursor-pointer transition-all duration-200 ${
                selected === option
                  ? isDark
                    ? "bg-blue-900 border-2 border-blue-500"
                    : "bg-blue-50 border-2 border-blue-500"
                  : isDark
                    ? "bg-gray-700 border-2 border-gray-600 hover:bg-gray-650"
                    : "bg-gray-50 border-2 border-gray-200 hover:bg-gray-100"
              } ${isSubmitted ? "pointer-events-none opacity-60" : ""}`}
            >
              <input
                type="radio"
                name="answer"
                value={option}
                checked={selected === option}
                onChange={() => setSelected(option)}
                disabled={isSubmitted}
                className="w-5 h-5 accent-blue-500"
              />
              <span
                className={`text-lg font-medium ${
                  isDark ? "text-white" : "text-gray-800"
                }`}
              >
                {option}
              </span>
            </label>
          ))}
        </div>

        <button
          onClick={handleNext}
          disabled={isSubmitted}
          className={`w-full py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg ${
            isSubmitted
              ? isDark
                ? "bg-gray-700 text-gray-500"
                : "bg-gray-300 text-gray-500"
              : "bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white"
          }`}
        >
          {currentIndex < questions.length - 1
            ? "Next Question"
            : "Complete Test"}
        </button>
      </div>
    </div>
  );
}
