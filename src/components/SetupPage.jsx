import React, { useState } from "react";
import TimeControlSelector from "./TimeControlSelector.jsx";
import CustomTimeControl from "./CustomTimeControl.jsx";
import IncrementInput from "./IncrementInput.jsx";

const SetupPage = ({ settings, setSettings, onStart }) => {
  const [minutes, setMinutes] = useState(settings.minutes);
  const [increment, setIncrement] = useState(settings.increment);

  const handleStart = () => {
    setSettings({ minutes, increment });
    onStart();
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-900 text-white">
      {/* Title */}
      <h1 className="text-center text-4xl font-extrabold p-6 bg-gray-800">
        The Ultimate Chess Clock
      </h1>

      {/* Setup content */}
      <div className="flex flex-col flex-1 justify-center items-center px-4">
        <div className="w-full max-w-md">
          {/* Preset time controls */}
          <TimeControlSelector
            onSelect={(m, inc) => {
              setMinutes(m);
              setIncrement(inc);
            }}
          />

          {/* Custom time controls */}
          <CustomTimeControl setMinutes={setMinutes} setIncrement={setIncrement} />

          {/* Increment input */}
          <IncrementInput increment={increment} setIncrement={setIncrement} />

          {/* Start button */}
          <button
            onClick={handleStart}
            className="mt-6 w-full px-6 py-3 bg-blue-500 text-white font-bold rounded-lg hover:bg-blue-600"
          >
            Start
          </button>
        </div>
      </div>
    </div>
  );
};

export default SetupPage;
