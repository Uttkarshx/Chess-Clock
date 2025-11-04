import React from "react";

const IncrementInput = ({ increment, setIncrement }) => {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-3 mb-4">
      <label className="font-bold text-lg text-gray-200">Increment (sec):</label>
      <input
        type="number"
        min="0"
        value={increment}
        onChange={(e) => setIncrement(Number(e.target.value))}
        className="w-24 px-3 py-2 rounded-lg border-2 border-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400 text-center font-semibold text-lg"
      />
    </div>
  );
};

export default IncrementInput;
