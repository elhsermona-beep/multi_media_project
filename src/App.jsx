import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Collection from "./pages/collection.jsx";
import MapPage from "./pages/MapPage.jsx";
import ItemPage from "./pages/ItemPage.jsx";
import AboutCredits from "./pages/AboutCredits.jsx";
import "./App.css";

function ScrollToSection() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    if (hash) document.querySelector(hash)?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash, key]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToSection />
      <div className="page">
        <Navbar title="Egypt map tour" />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collection" element={<Collection />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/item/:id" element={<ItemPage />} />
          <Route path="/about" element={<AboutCredits />} />
        </Routes>
        <Footer text="Interactive online exhibition of historic Egyptian landmarks, with 3D models and credited sources." />
      </div>
    </BrowserRouter>
  );
}
