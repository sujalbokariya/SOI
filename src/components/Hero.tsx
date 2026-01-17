import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Hero = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const slides = [
    {
      desktopImage: "/Sun_Pc.png",
      mobileImage: "/Sun_Mobile.png",
      title: "Sunflowerseed Oil",
      description: "Pure and natural sunflower oil for healthy cooking",
      href: "./products/sunflower-oil"
    },
    {
      desktopImage: "/Soya_Pc.png",
      mobileImage: "/Soya_mobile.png",
      title: "Soyabean Seed Oil",
      description: "Rich in nutrients and perfect for everyday cooking",
      href: "./products/soyabean-oil"
    },
    {
      desktopImage: "/Palm_Pc.png",
      mobileImage: "/Palm_Mobile.png",
      title: "Palm Oil",
      description: "Premium quality palm oil for versatile cooking needs",
      href: "./products/palm-oil"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
  };

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative h-screen max-h-[800px] overflow-hidden">
      {/* Image Carousel */}
      <motion.div
        className="absolute inset-0 w-full h-full"
        initial={false}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.picture
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 w-full h-full"
        >
          <source
            media="(min-width: 768px)"
            srcSet={slides[currentIndex].desktopImage}
          />
          <img
            src={slides[currentIndex].mobileImage}
            alt={slides[currentIndex].title}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </motion.picture>
        {/* Dark overlay for better text visibility */}
        <div className="absolute inset-0 bg-black bg-opacity-40" />
      </motion.div>

      {/* Content */}
      <div className="relative h-full">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="container mx-auto px-4 h-full flex items-center"
        >
          <div className="max-w-2xl">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6">
                <span className="block">Mirai Refined</span>
                <span className="block text-green-400">{slides[currentIndex].title}</span>
              </h1>
              <p className="text-lg md:text-xl text-white/90 mb-8">
                {slides[currentIndex].description}
              </p>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <a
                  href={slides[currentIndex].href}
                  className="inline-flex items-center px-6 py-3 md:px-8 md:py-4 text-base md:text-lg font-medium rounded-md text-green-700 bg-white hover:bg-green-50 transition-colors duration-200"
                >
                  Our Products
                </a>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>

        {/* Navigation Buttons */}
        <div className="absolute inset-x-0 bottom-0 flex justify-between items-center p-4 md:p-6">
          <button
            onClick={goToPrevious}
            className="bg-black/30 hover:bg-black/50 text-white p-2 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-400"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
          </button>
          
          {/* Dots Indicator */}
          <div className="flex space-x-3">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2.5 h-2.5 md:w-3 md:h-3 rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-400 ${
                  index === currentIndex ? 'bg-green-400 scale-125' : 'bg-white/70 hover:bg-white'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          <button
            onClick={goToNext}
            className="bg-black/30 hover:bg-black/50 text-white p-2 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-400"
            aria-label="Next slide"
          >
            <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;