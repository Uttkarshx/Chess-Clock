import React, { useState, useEffect } from "react";
import Timer from "./Timer.jsx";
import Controls from "./Controls.jsx";

const ChessClockPage = ({ settings, onBack }) => {
  const { minutes, increment } = settings;
  const [time1, setTime1] = useState(minutes * 60);
  const [time2, setTime2] = useState(minutes * 60);
  const [activePlayer, setActivePlayer] = useState(1);
  const [isRunning, setIsRunning] = useState(false);

  // Reset clocks when settings change
  useEffect(() => {
    setTime1(minutes * 60);
    setTime2(minutes * 60);
    setActivePlayer(1);
    setIsRunning(false);
  }, [minutes, increment]);

  // Timer loop
  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      if (activePlayer === 1) {
        setTime1((prev) => Math.max(prev - 1, 0));
      } else {
        setTime2((prev) => Math.max(prev - 1, 0));
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [isRunning, activePlayer]);

  const switchTurn = () => {
    if (!isRunning) return; // block when paused
    if (activePlayer === 1) {
      setTime1((prev) => prev + increment);
      setActivePlayer(2);
    } else {
      setTime2((prev) => prev + increment);
      setActivePlayer(1);
    }
  };

  const resetTimers = () => {
    setTime1(minutes * 60);
    setTime2(minutes * 60);
    setActivePlayer(1);
    setIsRunning(false);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Title */}
      <h1 className="text-center text-4xl font-extrabold p-4 bg-gray-800">
        The Ultimate Chess Clock
      </h1>

      {/* Timers */}
      <div className="flex flex-col flex-1">
        <Timer
          time={time1}
          active={activePlayer === 1}
          onClick={switchTurn}
          playerName="Player 1"
        />
        <Timer
          time={time2}
          active={activePlayer === 2}
          onClick={switchTurn}
          playerName="Player 2"
        />
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row justify-center p-4 bg-gray-800">
        <Controls
          onStart={() => setIsRunning(true)}
          onPause={() => setIsRunning(false)}
          onReset={resetTimers}
        />
        <button
          onClick={onBack}
          className="mt-2 sm:mt-0 sm:ml-4 px-4 py-2 bg-gray-600 rounded-lg hover:bg-gray-500 font-bold"
        >
          Back
        </button>
      </div>
    </div>
  );
};

export default ChessClockPage;
