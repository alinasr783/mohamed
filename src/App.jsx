import { useState } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import Home from "./pages/home";
import Projects from "./pages/Projects";
import About from "./pages/About"
import SplashCursor from "./components/SplashCursor";
// import TargetCursor from './components/TargetCursor';

function App() {
  return (
    <BrowserRouter>
      {/* <SplashCursor /> */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
