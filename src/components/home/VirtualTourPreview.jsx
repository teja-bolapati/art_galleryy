import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Play, ArrowRight, Maximize2 } from 'lucide-react';

const VirtualTourPreview = () => {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black to-gallery-dark relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(168,85,247,0.1),transparent_50%)]"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-2 glass-effect rounded-full text-sm font-semibold text-primary-300 mb-6">
              Immersive Experience
            </span>
            <h2 className="text-5xl font-playfair font-bold text-gradient mb-6">
              Step Into the Gallery
            </h2>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Experience art in a whole new dimension with our cutting-edge 3D virtual tours. 
              Walk through galleries, examine details up close, and learn about each piece's history.
            </p>
            
            <div className="space-y-4 mb-8">
              {[
                '360° panoramic views of every gallery',
                'Interactive artwork information panels',
                'Guided audio tours by expert curators',
                'Zoom in to see intricate details',
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center space-x-3"
                >
                  <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                  <span className="text-gray-300">{feature}</span>
                </motion.div>
              ))}
            </div>

            <Link to="/virtual-tour">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary flex items-center space-x-2"
              >
                <Play className="w-5 h-5" />
                <span>Start Virtual Tour</span>
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative group cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/30 to-gallery-accent/30 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-300"></div>
              <div className="relative glass-effect rounded-3xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1561214115-f2f134cc4912"
                  alt="Virtual Gallery Tour"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                
                {/* Play Button Overlay */}
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                >
                  <div className="w-24 h-24 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center border-4 border-white/30">
                    <Play className="w-12 h-12 text-white ml-2" fill="white" />
                  </div>
                </motion.div>

                {/* Info Cards */}
                <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                  <div className="glass-effect rounded-2xl p-4">
                    <p className="text-sm text-gray-300 mb-1">Current Exhibition</p>
                    <p className="text-lg font-playfair font-semibold">Renaissance Masters</p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-4 glass-effect rounded-full"
                  >
                    <Maximize2 className="w-6 h-6" />
                  </motion.button>
                </div>
              </div>
            </div>

            {/* Floating Stats */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-6 -right-6 glass-effect rounded-2xl p-6"
            >
              <p className="text-4xl font-bold text-gradient mb-1">12+</p>
              <p className="text-sm text-gray-400">Virtual Galleries</p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
              className="absolute -bottom-6 -left-6 glass-effect rounded-2xl p-6"
            >
              <p className="text-4xl font-bold text-gradient mb-1">500+</p>
              <p className="text-sm text-gray-400">Artworks</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VirtualTourPreview;
