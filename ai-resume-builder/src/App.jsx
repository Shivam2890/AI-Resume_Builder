import "./App.css";
import BuilderPage from "./pages/BuilderPage";
import HomePage from "./pages/HomePage";
import LandingPage from "./pages/LandingPage";
import { Routes, Route, Link } from "react-router-dom";
import StatsProgress from "./ui/StatsProgress";

function App() {
  return (
    <>
      <div className="card">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/build" element={<BuilderPage />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
