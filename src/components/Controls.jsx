import React from "react";

const Controls = ({ onStart, onPause, onReset }) => {
  const btnClass =
    "px-4 py-2 m-2 bg-gray-500 hover:bg-gray-400 rounded-lg font-bold";

  return (
    <div className="flex justify-center flex-wrap">
      <button className={btnClass} onClick={onStart}>
        Start
      </button>
      <button className={btnClass} onClick={onPause}>
        Pause
      </button>
      <button className={btnClass} onClick={onReset}>
        Reset
      </button>
    </div>
  );
};

export default Controls;
