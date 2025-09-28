import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Dashboard from "./pages/Dashboard";
import TrafficMonitoring from "./pages/TrafficMonitoring";
import Violations from "./pages/Violations";
import CitizenPortal from "./pages/CitizenPortal";
import Settings from "./pages/Settings";
import LoginForm from "./components/LoginForm";

export default function App() {
  // 👇 true = modal shows immediately on first load
  const [showLogin, setShowLogin] = useState(true);

  return (
    <Router>
      <div className="flex h-screen bg-gray-100 relative">
        <Sidebar />

        <div className="flex-1 flex flex-col">
          {/* <Header /> */}

          <main className="flex-1 overflow-auto p-6">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/monitoring" element={<TrafficMonitoring />} />
              <Route path="/violations" element={<Violations />} />
              <Route path="/citizens" element={<CitizenPortal />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </main>

          <Footer />
        </div>

        {/* 👇 Show login form immediately */}
        {showLogin && <LoginForm onClose={() => setShowLogin(false)} />}
      </div>
    </Router>
  );
}
