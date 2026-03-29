import React, { useState } from "react";
import "./App.css";
import DashboardPage from "./pages/DashboardPage";
import ResultPage from "./pages/ResultPage";

function App() {
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [resultData, setResultData] = useState(null);

  const handleResults = (data) => {
    setResultData(data);
    setCurrentPage("result");
  };

  const handleBackToDashboard = () => {
    setCurrentPage("dashboard");
  };

  return (
    <>
      {currentPage === "dashboard" ? (
        <DashboardPage onResults={handleResults} />
      ) : (
        <ResultPage data={resultData} onBack={handleBackToDashboard} />
      )}
    </>
  );
}

export default App;