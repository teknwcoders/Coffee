import { Search, ShoppingCart, Menu } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="absolute top-0 left-0 w-full z-50 bg-transparent pt-6">
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="#4A2E1B" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12.79 17.91C12.43 18.25 11.89 18.3 11.47 18.04C8.75 16.32 7 13.3 7 9.87C7 9.21 7.54 8.67 8.2 8.67C8.86 8.67 9.4 9.21 9.4 9.87C9.4 12.37 10.66 14.6 12.63 15.82C13.1 16.11 13.24 16.74 12.95 17.21C12.76 17.51 12.45 17.68 12.11 17.68V17.68C12 17.68 11.88 17.65 11.77 17.58L12.79 17.91Z" />
            </svg>
            <span className="text-3xl font-medium text-coffee-dark tracking-tight">et.</span>
          </div>

          {/* Desktop Menu - Centered */}
          <div className="hidden lg:flex items-center space-x-10">
            <a href="#home" className="text-coffee-dark font-medium hover:opacity-70 transition-opacity">Home</a>
            <a href="#about" className="text-coffee-dark font-medium hover:opacity-70 transition-opacity">About Us</a>
            <a href="#shop" className="text-coffee-dark font-medium hover:opacity-70 transition-opacity">Shop</a>
            <a href="#regions" className="text-coffee-dark font-medium hover:opacity-70 transition-opacity">Coffee Regions</a>
            <a href="#contact" className="text-coffee-dark font-medium hover:opacity-70 transition-opacity">Contact</a>
          </div>

          {/* Search & Cart */}
          <div className="hidden lg:flex items-center space-x-6">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Search" 
                className="bg-transparent border border-coffee-dark rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-coffee-dark transition-all w-56 placeholder:text-coffee-dark text-coffee-dark"
              />
              <Search className="absolute left-4 top-2.5 h-4 w-4 text-coffee-dark" strokeWidth={2.5} />
            </div>
            <button className="relative text-coffee-dark hover:opacity-70 transition-opacity">
              <ShoppingCart className="h-6 w-6" strokeWidth={2.5} />
              <span className="absolute -top-1 -right-2 h-4 w-4 bg-coffee-dark text-white text-[10px] font-bold rounded-full flex items-center justify-center">0</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-coffee-dark hover:opacity-70 focus:outline-none"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-[#F3EBE0] border-t border-coffee-DEFAULT/10 shadow-lg absolute w-full">
          <div className="px-4 pt-2 pb-6 space-y-2">
            <a href="#home" className="block px-3 py-2 text-base font-medium text-coffee-dark hover:bg-white/50 rounded-md">Home</a>
            <a href="#about" className="block px-3 py-2 text-base font-medium text-coffee-dark hover:bg-white/50 rounded-md">About Us</a>
            <a href="#shop" className="block px-3 py-2 text-base font-medium text-coffee-dark hover:bg-white/50 rounded-md">Shop</a>
            <a href="#regions" className="block px-3 py-2 text-base font-medium text-coffee-dark hover:bg-white/50 rounded-md">Coffee Regions</a>
            <a href="#contact" className="block px-3 py-2 text-base font-medium text-coffee-dark hover:bg-white/50 rounded-md">Contact</a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
