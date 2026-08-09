import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Dashboard from "./pages/Dashboard";
import Scholarships from "./pages/Scholarships";
import ScholarshipDetails from "./pages/ScholarshipDetails";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import AIChatbox from "./components/AIChatbox";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* Home */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* Authentication */}
        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/signup"
          element={<Signup />}
        />

        {/* Student Profile */}
        <Route
          path="/profile"
          element={<Profile />}
        />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        {/* Scholarships */}
        <Route
          path="/scholarships"
          element={<Scholarships />}
        />

        {/* Scholarship Details */}
        <Route
          path="/scholarships/:id"
          element={<ScholarshipDetails />}
        />

      </Routes>

      {/* AI Chatbox appears on every page */}
      <AIChatbox />

    </BrowserRouter>
  );
}

export default App;