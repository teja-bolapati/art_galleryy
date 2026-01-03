import React from 'react';
import { motion } from 'framer-motion';
import { Users, Palette, Award, Globe } from 'lucide-react';

const Statistics = () => {
  const stats = [
    { icon: Users, value: '50K+', label: 'Active Users', color: 'from-blue-500 to-cyan-500' },
    { icon: Palette, value: '1000+', label: 'Artworks', color: 'from-purple-500 to-pink-500' },
    { icon: Award, value: '200+', label: 'Artists', color: 'from-orange-500 to-red-500' },
    { icon: Globe, value: '45+', label: 'Countries', color: 'from-green-500 to-emerald-500' },
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gallery-dark">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="text-center"
            >
              <div className={`w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                <stat.icon className="w-10 h-10 text-white" />
              </div>
              <motion.h3
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-5xl font-bold text-gradient mb-2"
              >
                {stat.value}
              </motion.h3>
              <p className="text-gray-400 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;
