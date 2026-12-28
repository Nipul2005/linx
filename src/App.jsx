import "./App.css";

// Landing Home pages
import LandingPage from "./LandingHomePages/LandingPage";
import Login from "./LandingHomePages/Login";
import Signup from "./LandingHomePages/Signup";
// Landing Home pages end
import { Routes, Route } from "react-router";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/singup" element={<Signup />} />
    </Routes>
  );
}

export default App;
