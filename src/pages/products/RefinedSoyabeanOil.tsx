import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Droplets, Heart, Shield, Leaf, Package, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const RefinedSoyabeanOil = () => {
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
      name: "Mirai Refined Soyabean Oil",
      size: "Half Liter Bottle",
      image: "/Soya_500ml.png",
      features: ["Perfect for small families", "Glass bottle packaging", "Easy to handle", "Premium quality"]
    },
    {
      id: 2,
      name: "Mirai Refined Soyabean Oil",
      size: "1 Liter Bottle",
      image: "/Soya_1Ltr.png",
      features: ["Most popular size", "Durable bottle", "Easy pour spout", "Family pack"]
    },
    {
      id: 3,
      name: "Mirai Refined Soyabean Oil",
      size: "1 Liter Pouch",
      image: "/Soya_Pouch.png",
      features: ["Economical packaging", "Space-saving", "Easy storage", "Budget-friendly"]
    },
    {
      id: 4,
      name: "Mirai Refined Soyabean Oil",
      size: "5 Liters Can",
      image: "/Soya_5Ltr.jpg",
      features: ["Medium bulk size", "Metal can packaging", "Long-lasting", "Great value"]
    },
    {
      id: 5,
      name: "Mirai Refined Soyabean Oil",
      size: "15 Liter Can",
      image: "/Soya_15Ltr.jpg",
      features: ["Bulk packaging", "Commercial use", "Best value for money", "Heavy-duty can"]
    }
  ];

  const benefits = [
    {
      icon: Heart,
      title: "Heart Healthy",
      description: "Rich in polyunsaturated fats and omega-3 fatty acids for cardiovascular health"
    },
    {
      icon: Leaf,
      title: "Natural Antioxidants",
      description: "Contains vitamin E and natural antioxidants that protect against free radicals"
    },
    {
      icon: Shield,
      title: "Cholesterol Free",
      description: "Naturally cholesterol-free and helps maintain healthy cholesterol levels"
    },
    {
      icon: Droplets,
      title: "Light & Neutral",
      description: "Light texture with neutral taste that doesn't overpower food flavors"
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
              Refined Soyabean Oil
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              Rich in nutrients and perfect for everyday cooking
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
                About Soyabean Oil
              </h2>
              <div className="space-y-4 text-lg text-gray-600">
                <p>
                  Soyabean oil is extracted from soybeans and is one of the most widely consumed cooking oils 
                  globally. Our refined soyabean oil is carefully processed to retain its natural nutritional 
                  benefits while ensuring purity and quality.
                </p>
                <p>
                  Rich in essential fatty acids, particularly omega-3 and omega-6, soyabean oil supports 
                  heart health and provides essential nutrients your body needs. Its light texture and 
                  neutral taste make it perfect for all types of cooking.
                </p>
                <p>
                  Mirai's refined soyabean oil is ideal for everyday cooking, from sautéing vegetables 
                  to deep-frying, baking, and salad dressings. Its versatility and health benefits make 
                  it a kitchen essential for health-conscious families.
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
                src="/SoyaCan.png"
                alt="Soyabean Oil Production"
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
              Why Choose Our Soyabean Oil?
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Discover the exceptional benefits that make our refined soyabean oil perfect for healthy cooking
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
              Choose from our comprehensive range of packaging options to suit your needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={productsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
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
                    onClick={() => navigate('/contact')}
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
              Choose Healthy Cooking
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Experience the nutritional benefits and versatility of Mirai's refined soyabean oil
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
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

export default RefinedSoyabeanOil;