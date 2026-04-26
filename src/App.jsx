import React, { Suspense, lazy, useState } from "react";

const Dashboard = lazy(() => import("./Dashboard"));

function App() {
  const [showDashboard, setShowDashboard] = useState(false);

  return (
    <div>
      <h1>React 18 Webpack Demo</h1>

      <button onClick={() => setShowDashboard(true)}>
        Load Dashboard
      </button>

      {showDashboard && (
        <Suspense fallback={<p>Loading Dashboard...</p>}>
          <Dashboard />
        </Suspense>
      )}
    </div>
  );
}

export default App;