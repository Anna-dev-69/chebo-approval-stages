import React, { useState } from "react";
import "./App.css";
import Header from "./components/header/Header";
import CoordinationRoute from "./components/coordination-route/CoordinationRoute";
import Observers from "./components/observers/Observers";

function App() {
  const [currentStep, setCurrentStep] = useState(0);

  return (
    <div className="App">
      <Header currentStep={currentStep} />
      <div>
        <CoordinationRoute onCurrentStep={setCurrentStep} />
      </div>

      <Observers />
    </div>
  );
}

export default App;
