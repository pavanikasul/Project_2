import React from 'react';
import { useLocation } from 'react-router-dom';

// This page simply displays the summary returned from the analysis.
// In a real app you would pass the result via state or fetch it from the server.
const Summary = () => {
  const location = useLocation();
  // Expect result to be passed via location.state
  const result = location.state?.result;
  return (
    <div className="summary-card">
      <h2>AI Summary</h2>
      {result ? (
        <p>{result.summary || JSON.stringify(result)}</p>
      ) : (
        <p>No summary data available. Perform an analysis first.</p>
      )}
    </div>
  );
};

export default Summary;
