import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import AdminLayout from "./components/AdminLayout";
import OmMig from "./pages/OmMig";
import Contact from "./pages/contact";
import OmProjekt from "./pages/OmProjekt";
import Produkter from "./pages/Produkter";
import ProduktDetalj from "./pages/ProduktDetalj";
import AdminProdukter from "./pages/AdminProdukter";
import AdminNyProdukt from "./pages/AdminNyProdukt";
import usePageTitle from "./hooks/usePageTitle";

function Hem() {
  usePageTitle("Hem");

  return (
    <>
      <Hero />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Admin-sidor med egen layout (ingen Header/Footer) */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="products" element={<AdminProdukter />} />
          <Route path="products/new" element={<AdminNyProdukt />} />
        </Route>

        {/* Publika sidor med vanlig layout */}
        <Route
          path="/*"
          element={
            <div className="layout">
              <Header />
              <Routes>
                <Route path="/" element={<Hem />} />
                <Route path="/om-mig" element={<OmMig />} />
                <Route path="/om-projekt" element={<OmProjekt />} />
                <Route path="/kontakt" element={<Contact />} />
                <Route path="/produkter" element={<Produkter />} />
                <Route path="/produkter/:slug" element={<ProduktDetalj />} />
              </Routes>
              <Footer />
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
