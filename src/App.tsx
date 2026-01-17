import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import About from './components/About';
import Certifications from './components/Certifications';
import Stats from './components/Stats';
import Reviews from './components/Reviews';
import Footer from './components/Footer';
import AboutUs from './pages/AboutUs';
import Recipes from './pages/Recipes';
import Blog from './pages/Blog';
import ContactUs from './pages/ContactUs';
import RefinedPalmOil from './pages/products/RefinedPalmOil';
import RefinedSoyabeanOil from './pages/products/RefinedSoyabeanOil';
import RefinedSunflowerOil from './pages/products/RefinedSunflowerOil';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Navbar />
        <Routes>
          <Route path="/" element={
            <main>
              <Hero />
              <Features />
              <About />
              <Certifications />
              <Stats />
              <Reviews />
            </main>
          } />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/recipes" element={<Recipes />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/products/palm-oil" element={<RefinedPalmOil />} />
          <Route path="/products/soyabean-oil" element={<RefinedSoyabeanOil />} />
          <Route path="/products/sunflower-oil" element={<RefinedSunflowerOil />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;