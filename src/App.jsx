import React from "react";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Products from "./components/Products.jsx";
import Benefits from "./components/Benefits.jsx";
import BrandingCase from "./components/BrandingCase.jsx";
import Community from "./components/Community.jsx";
import Stockists from "./components/Stockists.jsx";
import Blog from "./components/Blog.jsx";
import CTA from "./components/CTA.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <Nav />
      <main>
        <Hero />
        <Products />
        <Benefits />
        <BrandingCase />
        <Community />
        <Stockists />
        <Blog />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
