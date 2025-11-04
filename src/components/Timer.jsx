import React from "react";

export const formatTime = (seconds) => {
  const m = Math.floor(seconds / 60).toString().padStart(2, "0");
  const s = (seconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
};

const Timer = ({ time, active, onClick, playerName }) => {
  return (
    <div
      onClick={onClick}
      className={`flex flex-col items-center justify-center flex-1 cursor-pointer
        ${active ? "bg-blue-500 text-white" : "bg-gray-700 text-gray-200"}`}
    >
      <h2 className="text-xl font-bold mb-2">{playerName}</h2>
      <span className="text-6xl font-extrabold">{formatTime(time)}</span>
    </div>
  );
};

export default Timer;
