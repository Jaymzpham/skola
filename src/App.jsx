import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Projekt from "./components/Projekt";
import Footer from "./components/Footer";
import OmMig from "./pages/OmMig";
import Contact from "./pages/contact";

function Hem() {
  return (
    <>
      <Header />
      <Hero />
      <Projekt />
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Hem />} />
        <Route path="/om-mig" element={<OmMig />} />
        <Route path="/kontakt" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
