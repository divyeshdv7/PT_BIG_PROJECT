import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "./data/LanguageContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Businesses from "./pages/Businesses";
import BusinessDetails from "./pages/BusinessDetails";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Navbar/>
        <main>
          <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/about" element={<About/>}/>
            <Route path="/businesses" element={<Businesses/>}/>
            <Route path="/businesses/:id" element={<BusinessDetails/>}/>
            <Route path="/contact" element={<Contact/>}/>
          </Routes>
        </main>
        <Footer/>
      </BrowserRouter>
    </LanguageProvider>
  );
}
