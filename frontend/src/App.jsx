
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";

import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import URLDetection from "./pages/URLDetection";
import TextDetection from "./pages/TextDetection";
import ImageDetection from "./pages/ImageDetection";
import VideoDetection from "./pages/VideoDetection";
import History from "./pages/History";
import About from "./pages/About";

function App() {
  return (
    <BrowserRouter>

      <div className="flex min-h-screen bg-slate-950 text-white">

        <Sidebar />

        <main className="flex-1 min-w-0">

          <Routes>

            <Route path="/" element={<Home />} />

            <Route path="/dashboard" element={<Dashboard />} />

            <Route path="/url-detection" element={<URLDetection />} />

            <Route path="/text-detection" element={<TextDetection />} />

            <Route path="/image-detection" element={<ImageDetection />} />

            <Route path="/video-detection" element={<VideoDetection />} />

            <Route path="/history" element={<History />} />

            <Route path="/about" element={<About />} />

          </Routes>

        </main>

      </div>

    </BrowserRouter>
  );
}

export default App;
