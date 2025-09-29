import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import UserManager from "./components/UserManager";
import ExperienceSection from "./components/experience/ExperienceSection";
import Navigation from "./components/Navigation";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm">
          <div className="max-w-4xl mx-auto px-6 py-4 ">
            <h1 className="text-2xl font-bold text-gray-900">
              Resume Builder UI
            </h1>
            <p className="text-gray-600">
              React + Vite + Redux + ShadCN + Testing
            </p>
          </div>
          <Navigation />
        </header>
        <main className="py-8">
          <Routes>
            <Route path="/" element={<UserManager />} />
            <Route path="/experience" element={<ExperienceSection />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
