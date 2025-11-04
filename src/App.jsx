import React, { useState } from "react";
import SetupPage from "./components/SetupPage.jsx";
import ChessClockPage from "./components/ChessClockPage.jsx";

const App = () => {
  const [setupDone, setSetupDone] = useState(false);
  const [settings, setSettings] = useState({ minutes: 5, increment: 0 });

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col">
      {!setupDone ? (
        <SetupPage
          settings={settings}
          setSettings={setSettings}
          onStart={() => setSetupDone(true)}
        />
      ) : (
        <ChessClockPage
          settings={settings}
          onBack={() => setSetupDone(false)}
        />
      )}
    </div>
  );
};

export default App;
