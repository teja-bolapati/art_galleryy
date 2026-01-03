import React from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, Maximize2, Info } from 'lucide-react';

const VirtualTour = () => {
  return (
    <div className="min-h-screen pt-20 bg-black">
      <div className="relative h-screen">
        {/* Tour Viewer */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1561214115-f2f134cc4912"
            alt="Virtual Gallery"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/50"></div>
        </div>

        {/* Controls */}
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-effect rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-playfair font-bold text-white mb-2">
                    Renaissance Gallery
                  </h2>
                  <p className="text-gray-400">Room 1 of 12</p>
                </div>
                <div className="flex items-center space-x-4">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-4 glass-effect rounded-full hover:bg-white/20"
                  >
                    <Info className="w-6 h-6" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-4 glass-effect rounded-full hover:bg-white/20"
                  >
                    <Volume2 className="w-6 h-6" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-4 glass-effect rounded-full hover:bg-white/20"
                  >
                    <Maximize2 className="w-6 h-6" />
                  </motion.button>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-4 bg-primary-500 rounded-full hover:bg-primary-600"
                >
                  <Play className="w-6 h-6" fill="white" />
                </motion.button>
                <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '30%' }}
                    className="h-full bg-gradient-to-r from-primary-500 to-gallery-accent"
                  ></motion.div>
                </div>
                <span className="text-sm text-gray-400">2:45 / 8:30</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Navigation Hotspots */}
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute top-1/2 left-1/4 w-12 h-12 bg-primary-500/50 backdrop-blur-sm rounded-full flex items-center justify-center cursor-pointer"
        >
          <div className="w-6 h-6 bg-white rounded-full"></div>
        </motion.div>

        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
          className="absolute top-1/3 right-1/3 w-12 h-12 bg-primary-500/50 backdrop-blur-sm rounded-full flex items-center justify-center cursor-pointer"
        >
          <div className="w-6 h-6 bg-white rounded-full"></div>
        </motion.div>
      </div>
    </div>
  );
};

export default VirtualTour;
