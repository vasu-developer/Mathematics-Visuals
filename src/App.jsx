import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home";
import Calculus from "./pages/Topics/Calculus";
import Functions from "./pages/Topics/Calculus/Functions";
import Limits from "./pages/Topics/Calculus/Limits";
import Continuity from "./pages/Topics/Calculus/Continuity";
import Differentiability from "./pages/Topics/Calculus/Differentiability";
import Differentiation from "./pages/Topics/Calculus/Differentiation";
import Integration from "./pages/Topics/Calculus/Integration";
import Applications from "./pages/Topics/Calculus/Applications";

export default function App() {
  return (
    <>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/calculus" element={<Calculus />} />
      <Route path="/calculus/functions" element={<Functions />} />
      <Route path="/calculus/limits" element={<Limits />} />
      <Route path="/calculus/continuity" element={<Continuity />} />
      <Route path="/calculus/differentiability" element={<Differentiability />} />
      <Route path="/calculus/differentiation" element={<Differentiation />} />
      <Route path="/calculus/integration" element={<Integration />} />
      <Route path="/calculus/applications" element={<Applications />} />
    </Routes>
    </>
  );
}
