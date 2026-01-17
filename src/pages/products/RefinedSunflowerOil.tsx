import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Droplets, Heart, Shield, Sun, Package, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const RefinedSunflowerOil = () => {
  const navigate = useNavigate();
  const [heroRef, heroInView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const [productsRef, productsInView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const products = [
    {
      id: 1,
      name: "Mirai Refined Sunflower Oil",
      size: "1 Liter Pouch",
      image: "/Sun_Pouch.jpg",
      features: ["Convenient pouch packaging", "Easy to store", "Perfect for daily cooking", "Economical choice"]
    },
    {
      id: 2,
      name: "Mirai Refined Sunflower Oil",
      size: "5 Liters Can",
      image: "/Sun_Pc.png",
      features: ["Medium bulk size", "Durable metal can", "Great for families", "Excellent value"]
    },
    {
      id: 3,
      name: "Mirai Refined Sunflower Oil",
      size: "15 Liter Can",
      image: "/Sun15Ltr.jpg",
      features: ["Bulk packaging", "Commercial use", "Best value for money", "Long-lasting supply"]
    }
  ];

  const benefits = [
    {
      icon: Heart,
      title: "Heart Healthy",
      description: "High in vitamin E and low in saturated fats, promoting cardiovascular health"
    },
    {
      icon: Sun,
      title: "Rich in Vitamin E",
      description: "Natural source of vitamin E, a powerful antioxidant for skin and immune health"
    },
    {
      icon: Shield,
      title: "High Smoke Point",
      description: "Excellent for high-temperature cooking, frying, and baking applications"
    },
    {
      icon: Droplets,
      title: "Light & Pure",
      description: "Light golden color with mild flavor that enhances natural food taste"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-green-600 to-green-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={heroRef}
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Refined Sunflower Oil
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              Pure and natural sunflower oil for healthy cooking
            </p>
          </motion.div>
        </div>
      </section>

      {/* Product Information */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={heroInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                About Sunflower Oil
              </h2>
              <div className="space-y-4 text-lg text-gray-600">
                <p>
                  Sunflower oil is extracted from sunflower seeds and is renowned for its light taste, 
                  high smoke point, and exceptional nutritional profile. Our refined sunflower oil 
                  undergoes careful processing to maintain its natural goodness.
                </p>
                <p>
                  Rich in vitamin E and low in saturated fats, sunflower oil is an excellent choice 
                  for health-conscious cooking. Its neutral flavor allows the natural taste of your 
                  ingredients to shine through while providing essential nutrients.
                </p>
                <p>
                  Mirai's refined sunflower oil is perfect for all cooking methods - from light 
                  sautéing to deep-frying, baking, and salad dressings. Its stability at high 
                  temperatures makes it ideal for professional kitchens and home cooking alike.
                </p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={heroInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <img
                src="/Sun_Pc.png"
                alt="Sunflower Oil Production"
                className="rounded-lg shadow-xl w-full h-[400px] object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our Sunflower Oil?
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Experience the natural goodness and versatility of our premium refined sunflower oil
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="text-center p-6 bg-gray-50 rounded-lg"
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"
                >
                  <benefit.icon className="w-8 h-8 text-green-600" />
                </motion.div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={productsRef}
            initial={{ opacity: 0, y: 20 }}
            animate={productsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Available Sizes
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Choose from our range of convenient packaging options for every need
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={productsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />

                </div>
                
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <Package className="w-6 h-6 text-green-600 mr-2" />
                    <h3 className="text-xl font-bold text-gray-900">{product.size}</h3>
                  </div>
                  
                  <h4 className="text-lg font-semibold text-gray-800 mb-4">{product.name}</h4>
                  
                  <ul className="space-y-2 mb-6">
                    {product.features.map((feature, i) => (
                      <li key={i} className="flex items-center text-gray-600">
                        <Award className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full bg-green-600 text-white py-3 px-4 rounded-md hover:bg-green-700 transition-colors duration-200"
                  >
                    Contact for Purchase
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-green-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={productsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Pure & Natural Choice
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Experience the natural goodness and superior quality of Mirai's refined sunflower oil
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/contact')}
              className="bg-white text-green-600 px-8 py-3 rounded-md font-semibold hover:bg-gray-100 transition-colors duration-200"
            >
              Get Quote Now
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default RefinedSunflowerOil;