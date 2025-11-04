import React from "react";

const timeControls = [
  { label: "Bullet 1|0", minutes: 1, increment: 0 },
  { label: "Bullet 2|1", minutes: 2, increment: 1 },
  { label: "Blitz 3|0", minutes: 3, increment: 0 },
  { label: "Blitz 5|3", minutes: 5, increment: 3 },
  { label: "Rapid 10|0", minutes: 10, increment: 0 },
  { label: "Rapid 15|10", minutes: 15, increment: 10 },
];

const TimeControlSelector = ({ onSelect }) => {
  return (
    <div className="flex flex-wrap justify-center gap-3 mb-4">
      {timeControls.map((tc) => (
        <button
          key={tc.label}
          onClick={() => onSelect(tc.minutes, tc.increment)}
          className="px-4 py-2 rounded-lg font-bold bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-md transition-transform transform hover:scale-105"
        >
          {tc.label}
        </button>
      ))}
    </div>
  );
};

export default TimeControlSelector;
