import React, { useState } from "react";

const CustomTimeControl = ({ setMinutes, setIncrement }) => {
  const [minutesInput, setMinutesInput] = useState(5);
  const [incrementSec, setIncrementSec] = useState(0);

  const handleApply = () => {
    setMinutes(Math.max(minutesInput, 0));
    setIncrement(Math.max(incrementSec, 0));
  };

  return (
    <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-3 mb-4">
      <div className="flex items-center space-x-2">
        <label className="font-bold text-gray-200">Minutes:</label>
        <input
          type="number"
          min="0"
          value={minutesInput}
          onChange={(e) => setMinutesInput(Number(e.target.value))}
          className="w-20 px-2 py-1 rounded-lg border-2 border-gray-400 text-center"
        />
      </div>
      <div className="flex items-center space-x-2">
        <label className="font-bold text-gray-200">Increment (sec):</label>
        <input
          type="number"
          min="0"
          value={incrementSec}
          onChange={(e) => setIncrementSec(Number(e.target.value))}
          className="w-20 px-2 py-1 rounded-lg border-2 border-gray-400 text-center"
        />
      </div>
      <button
        onClick={handleApply}
        className="px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold rounded-lg shadow-md hover:scale-105 transform transition-transform"
      >
        Apply Custom Time
      </button>
    </div>
  );
};

export default CustomTimeControl;
