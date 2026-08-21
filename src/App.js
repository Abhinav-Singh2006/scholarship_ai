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
    <BrowserRouter basename="/scholarship_ai">
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/signup" element={<Signup />} />

        <Route path="/profile" element={<Profile />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/scholarships" element={<Scholarships />} />

        <Route
          path="/scholarships/:id"
          element={<ScholarshipDetails />}
        />

      </Routes>

      <AIChatbox />

    </BrowserRouter>
  );
}

export default App;