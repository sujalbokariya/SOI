import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Shield, Award, CheckCircle, Globe, Building } from 'lucide-react';

const Certifications = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const certifications = [
    {
      icon: Shield,
      title: 'FSSAI Certified',
      description: 'License No. 10018022008317'
    },
    {
      icon: Award,
      title: 'ISO 22000:2018',
      description: 'Certified for Food Safety Management Systems'
    },
    {
      icon: CheckCircle,
      title: 'FORTIFIED',
      description: 'Meeting Global Alliance for Improved Nutrition standards'
    },
    {
      icon: Globe,
      title: 'Importer-Exporter Code (IEC)',
      description: 'IEC: AAEFS0418C '
    },
    {
      icon: Building,
      title: 'MSME Registered',
      description: 'Registered under the Ministry of MSME, Government of India'
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900">Certified Excellence</h2>
          <p className="mt-4 text-lg text-gray-600">Recognized and certified by leading industry authorities</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="flex flex-col items-center p-6 bg-gray-50 rounded-lg"
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4"
              >
                <cert.icon className="w-8 h-8 text-green-600" />
              </motion.div>
              <h3 className="text-xl font-semibold text-center text-gray-900 mb-2">{cert.title}</h3>
              <p className="text-gray-600 text-center">{cert.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;