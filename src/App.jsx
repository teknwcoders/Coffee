import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import Shop from './components/Shop';
import Desserts from './components/Desserts';
import CoffeeRegions from './components/CoffeeRegions';
import Contact from './components/Contact';

function App() {
  return (
    <div className="font-sans antialiased bg-coffee-light text-coffee-dark selection:bg-coffee-DEFAULT selection:text-white overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <AboutUs />
        <Shop />
        <Desserts />
        <CoffeeRegions />
        <Contact />
      </main>
      
      {/* Footer */}
      <footer className="bg-coffee-deep text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          <div>
            <span className="text-3xl font-bold tracking-tighter block mb-2 text-coffee-light">et.</span>
            <p className="text-white/60 text-sm max-w-xs">Exporting the true taste of Ethiopian coffee to the world, sustainably and ethically.</p>
          </div>
          <div className="flex gap-8 text-sm font-medium">
            <a href="#home" className="hover:text-coffee-accent transition-colors">Home</a>
            <a href="#about" className="hover:text-coffee-accent transition-colors">About</a>
            <a href="#shop" className="hover:text-coffee-accent transition-colors">Shop</a>
            <a href="#contact" className="hover:text-coffee-accent transition-colors">Contact</a>
          </div>
          <div className="text-white/40 text-sm">
            &copy; {new Date().getFullYear()} Jebena Buna. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
