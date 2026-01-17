import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Wheat, Leaf, Shield, Users, CheckCircle, MapPin } from 'lucide-react';

const Features = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const features = [
    {
      icon: Wheat,
      title: 'Quality',
      subtitle: 'Ingredients',
      bgColor: 'bg-green-200'
    },
    {
      icon: Shield,
      title: "'Better' Nutrition",
      subtitle: 'Everyday',
      bgColor: 'bg-green-200'
    },
    {
      icon: Leaf,
      title: 'Preservative',
      subtitle: 'Free Foods',
      bgColor: 'bg-green-200'
    },
    {
      icon: Users,
      title: 'Responsible',
      subtitle: 'Practices',
      bgColor: 'bg-green-200'
    },
    {
      icon: CheckCircle,
      title: 'Zero',
      subtitle: 'Adulteration',
      bgColor: 'bg-green-200'
    },
    {
      icon: MapPin,
      title: 'Made in',
      subtitle: 'India',
      bgColor: 'bg-green-200'
    }
  ];

  const iconVariants = {
    hidden: { scale: 0, rotate: -180 },
    visible: { 
      scale: 1, 
      rotate: 0,
      transition: { 
        type: "spring",
        stiffness: 260,
        damping: 20,
        duration: 1.5
      }
    },
    hover: { 
      scale: 1.1,
      rotate: 5,
      transition: { 
        type: "spring",
        stiffness: 400,
        damping: 10
      }
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900">
            'Mirai Oils' We Deliver Quality
          </h2>
        </motion.div>

        <motion.div 
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 md:gap-12"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="flex flex-col items-center text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <motion.div 
                className={`w-24 h-24 rounded-full ${feature.bgColor} flex items-center justify-center mb-4`}
                variants={iconVariants}
                whileHover="hover"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ 
                    delay: index * 0.2 + 0.3,
                    type: "spring",
                    stiffness: 260,
                    damping: 20
                  }}
                >
                  <feature.icon className="w-12 h-12 text-gray-800" />
                </motion.div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ 
                  delay: index * 0.2 + 0.5,
                  duration: 0.5
                }}
              >
                <h3 className="text-lg font-semibold text-gray-900">{feature.title}</h3>
                <p className="text-gray-600">{feature.subtitle}</p>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Features;