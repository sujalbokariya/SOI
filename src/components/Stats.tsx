import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Users, Truck, Clock, MapPin } from 'lucide-react';

const Stats = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const stats = [
    {
      icon: Users,
      value: '300+',
      label: 'Distributors',
      suffix: ''
    },
    {
      icon: Truck,
      value: '100,000',
      label: 'Dispatch',
      suffix: 'Liters'
    },
    {
      icon: Clock,
      value: '30',
      label: 'Trust Years',
      suffix: 'Years'
    },
    {
      icon: MapPin,
      value: '150',
      label: 'Delivery',
      suffix: 'Locations'
    }
  ];

  return (
    <section className="py-16 bg-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              ref={ref}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="text-center"
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full shadow-lg mb-4"
              >
                <stat.icon className="w-8 h-8 text-green-600" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
              >
                <div className="text-3xl font-bold text-gray-900 mb-1">
                  {stat.value}
                  <span className="text-lg ml-1">{stat.suffix}</span>
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;