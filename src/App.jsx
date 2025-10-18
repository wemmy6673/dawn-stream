import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Library from "./components/Library";
import Recommendations from "./components/Recommendations";
import Metrics from "./components/Metrics";
import Settings from "./components/Settings";
import About from "./components/About";

function App() {
  const [activeTab, setActiveTab] = useState("Dashboard");

  const renderContent = () => {
    switch (activeTab) {
      case "Dashboard": return <Dashboard />;
      case "Library": return <Library />;
      case "Recommendations": return <Recommendations />;
      case "Metrics": return <Metrics />;
      case "Settings": return <Settings />;
      case "About": return <About />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-900 text-gray-100">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab}  />
      <main className="flex-1 p-6 overflow-y-auto">{renderContent()}</main>
    </div>
  );
}

export default App;
