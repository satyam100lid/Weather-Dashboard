import { useState } from "react";
import Tab1 from "./components/Tab1";
import Tab2 from "./components/Tab2";

function App() {
  const [activeTab, setActiveTab] = useState(1);

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Weather Dashboard</h1>

      {/* 🔹 Buttons */}
      <button onClick={() => setActiveTab(1)}>Tab 1</button>
      <button onClick={() => setActiveTab(2)}>Tab 2</button>

      {/* 🔹 Conditional Rendering */}
      {activeTab === 1 && <Tab1 />}
      {activeTab === 2 && <Tab2 />}
    </div>
  );
}

export default App;