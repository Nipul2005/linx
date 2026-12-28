import "./App.css";

// Landing Home pages
import LandingPage from "./LandingHomePages/LandingPage";
import Login from "./LandingHomePages/Login";
import Signup from "./LandingHomePages/Signup";
// Landing Home pages end

// dashbaord pages
import Layout from "./Dashboard/Layout";
// dashboard pages end
import { Routes, Route } from "react-router";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/home" element={<Layout />} />
    </Routes>
  );
}

export default App;
