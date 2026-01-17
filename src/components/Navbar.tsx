import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { scrollY } = useScroll();

  // Transform values for animation
  const headerHeight = useTransform(scrollY, [0, 80], ['4rem', '3.5rem']);
  const headerBackground = useTransform(
    scrollY,
    [0, 80],
    ['rgba(255, 255, 255, 0)', 'rgba(255, 255, 255, 0.95)']
  );
  const headerBackdropBlur = useTransform(scrollY, [0, 80], ['blur(0px)', 'blur(8px)']);

  // Update scroll state for mobile menu
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll to top when location changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  const handleNavClick = () => {
    setIsOpen(false);
    setIsProductsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const productItems = [
    { name: 'Refined Palm Oil', path: '/products/palm-oil' },
    { name: 'Refined Soyabean Oil', path: '/products/soyabean-oil' },
    { name: 'Refined Sunflower Oil', path: '/products/sunflower-oil' }
  ];

  return (
    <motion.nav
      className="fixed w-full z-50"
      style={{
        height: headerHeight,
        backgroundColor: headerBackground,
        backdropFilter: headerBackdropBlur,
      }}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex justify-between items-center h-full">
          <motion.div 
            className="flex-shrink-0"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link to="/" onClick={handleNavClick}>
              <img src="/logo.png" alt="Mirai Oil" className="h-12 transition-all duration-200" />
            </Link>
          </motion.div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-8">
              {/* Home */}
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                <Link to="/" onClick={handleNavClick} className={`transition-all duration-200 ${
                  location.pathname === '/' 
                    ? (isScrolled ? 'text-green-600 font-semibold' : 'text-green-300 font-semibold') 
                    : (isScrolled ? 'text-gray-800 hover:text-green-600 text-sm' : 'text-white hover:text-green-300 text-base')
                }`}>
                  Home
                </Link>
              </motion.div>

              {/* About Us */}
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                <Link to="/about" onClick={handleNavClick} className={`transition-all duration-200 ${
                  location.pathname === '/about' 
                    ? (isScrolled ? 'text-green-600 font-semibold' : 'text-green-300 font-semibold') 
                    : (isScrolled ? 'text-gray-800 hover:text-green-600 text-sm' : 'text-white hover:text-green-300 text-base')
                }`}>
                  About Us
                </Link>
              </motion.div>

              {/* Products Dropdown */}
              <div className="relative">
                <motion.button
                  onClick={() => setIsProductsOpen(!isProductsOpen)}
                  className={`flex items-center transition-all duration-200 ${
                    location.pathname.startsWith('/products')
                      ? (isScrolled ? 'text-green-600 font-semibold' : 'text-green-300 font-semibold')
                      : (isScrolled 
                          ? 'text-gray-800 hover:text-green-600 text-sm' 
                          : 'text-white hover:text-green-300 text-base')
                  }`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Products
                  <ChevronDown className={`ml-1 w-4 h-4 transition-transform duration-200 ${
                    isProductsOpen ? 'rotate-180' : ''
                  }`} />
                </motion.button>

                <motion.div
                  className={`absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl border ${
                    isProductsOpen ? 'block' : 'hidden'
                  }`}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: isProductsOpen ? 1 : 0, y: isProductsOpen ? 0 : -10 }}
                  transition={{ duration: 0.2 }}
                >
                  {productItems.map((product) => (
                    <motion.div key={product.name} whileHover={{ x: 5 }}>
                      <Link
                        to={product.path}
                        onClick={handleNavClick}
                        className={`block px-4 py-3 text-gray-800 hover:text-green-600 hover:bg-green-50 transition-colors duration-200 first:rounded-t-lg last:rounded-b-lg ${
                          location.pathname === product.path ? 'text-green-600 bg-green-50 font-semibold' : ''
                        }`}
                      >
                        {product.name}
                      </Link>
                    </motion.div>
                  ))}
                </motion.div>
              </div>

              {/* Recipes */}
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                <Link to="/recipes" onClick={handleNavClick} className={`transition-all duration-200 ${
                  location.pathname === '/recipes' 
                    ? (isScrolled ? 'text-green-600 font-semibold' : 'text-green-300 font-semibold') 
                    : (isScrolled ? 'text-gray-800 hover:text-green-600 text-sm' : 'text-white hover:text-green-300 text-base')
                }`}>
                  Recipes
                </Link>
              </motion.div>

              {/* Blog */}
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                <Link to="/blog" onClick={handleNavClick} className={`transition-all duration-200 ${
                  location.pathname === '/blog' 
                    ? (isScrolled ? 'text-green-600 font-semibold' : 'text-green-300 font-semibold') 
                    : (isScrolled ? 'text-gray-800 hover:text-green-600 text-sm' : 'text-white hover:text-green-300 text-base')
                }`}>
                  Blog
                </Link>
              </motion.div>

              {/* Contact Us */}
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                <Link to="/contact" onClick={handleNavClick} className={`transition-all duration-200 ${
                  location.pathname === '/contact' 
                    ? (isScrolled ? 'text-green-600 font-semibold' : 'text-green-300 font-semibold') 
                    : (isScrolled ? 'text-gray-800 hover:text-green-600 text-sm' : 'text-white hover:text-green-300 text-base')
                }`}>
                  Contact Us
                </Link>
              </motion.div>
            </div>
          </div>

          <motion.button
            className={`md:hidden transition-colors duration-200 ${
              isScrolled ? 'text-gray-800' : 'text-white'
            }`}
            onClick={() => setIsOpen(!isOpen)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            {isOpen ? <X /> : <Menu />}
          </motion.button>
        </div>
      </div>

      {/* Mobile menu */}
      <motion.div 
        className={`md:hidden ${isOpen ? 'block' : 'hidden'}`}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: isOpen ? 1 : 0, y: isOpen ? 0 : -10 }}
        transition={{ duration: 0.2 }}
      >
        <motion.div 
          className="px-2 pt-2 pb-3 space-y-1 sm:px-3"
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(8px)',
          }}
        >
          {/* Home */}
          <motion.div whileHover={{ x: 10 }} whileTap={{ scale: 0.95 }}>
            <Link to="/" className={`block px-3 py-2 ${
              location.pathname === '/' ? 'text-green-600 font-semibold' : 'text-gray-800 hover:text-green-600'
            }`} onClick={handleNavClick}>
              Home
            </Link>
          </motion.div>

          {/* About Us */}
          <motion.div whileHover={{ x: 10 }} whileTap={{ scale: 0.95 }}>
            <Link to="/about" className={`block px-3 py-2 ${
              location.pathname === '/about' ? 'text-green-600 font-semibold' : 'text-gray-800 hover:text-green-600'
            }`} onClick={handleNavClick}>
              About Us
            </Link>
          </motion.div>

          {/* Products */}
          <motion.div whileHover={{ x: 10 }} whileTap={{ scale: 0.95 }}>
            <button
              onClick={() => setIsProductsOpen(!isProductsOpen)}
              className="flex items-center justify-between w-full px-3 py-2 text-gray-800 hover:text-green-600 transition-colors duration-200"
            >
              Products
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isProductsOpen ? 'rotate-180' : ''}`} />
            </button>
          </motion.div>

          {/* Dropdown */}
          {isProductsOpen && (
            <div className="pl-4 space-y-1">
              {productItems.map((product) => (
                <motion.div key={product.name} whileHover={{ x: 10 }} whileTap={{ scale: 0.95 }}>
                  <Link
                    to={product.path}
                    className={`block px-3 py-2 text-sm ${
                      location.pathname === product.path
                        ? 'text-green-600 font-semibold'
                        : 'text-gray-600 hover:text-green-600'
                    }`}
                    onClick={handleNavClick}
                  >
                    {product.name}
                  </Link>
                </motion.div>
              ))}
            </div>
          )}

          {/* Recipes */}
          <motion.div whileHover={{ x: 10 }} whileTap={{ scale: 0.95 }}>
            <Link to="/recipes" className={`block px-3 py-2 ${
              location.pathname === '/recipes' ? 'text-green-600 font-semibold' : 'text-gray-800 hover:text-green-600'
            }`} onClick={handleNavClick}>
              Recipes
            </Link>
          </motion.div>

          {/* Blog */}
          <motion.div whileHover={{ x: 10 }} whileTap={{ scale: 0.95 }}>
            <Link to="/blog" className={`block px-3 py-2 ${
              location.pathname === '/blog' ? 'text-green-600 font-semibold' : 'text-gray-800 hover:text-green-600'
            }`} onClick={handleNavClick}>
              Blog
            </Link>
          </motion.div>

          {/* Contact Us */}
          <motion.div whileHover={{ x: 10 }} whileTap={{ scale: 0.95 }}>
            <Link to="/contact" className={`block px-3 py-2 ${
              location.pathname === '/contact' ? 'text-green-600 font-semibold' : 'text-gray-800 hover:text-green-600'
            }`} onClick={handleNavClick}>
              Contact Us
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.nav>
  );
};

export default Navbar;