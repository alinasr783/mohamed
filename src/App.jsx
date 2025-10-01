import { useState } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import Home from "./pages/home";
import SplashCursor from "./components/SplashCursor";
// import TargetCursor from './components/TargetCursor';

function App() {
  return (
    <BrowserRouter>
      {/* <SplashCursor /> */}
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
