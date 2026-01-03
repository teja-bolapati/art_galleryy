import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Eye } from 'lucide-react';

const ArtworkCard = ({ artwork, index, viewMode }) => {
  if (viewMode === 'list') {
    return (
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: index * 0.1 }}
        className="glass-effect rounded-2xl overflow-hidden hover:bg-white/10 transition-all duration-300"
      >
        <Link to={`/artwork/${artwork.id}`}>
          <div className="flex flex-col md:flex-row">
            <div className="md:w-1/3 aspect-[4/3] md:aspect-auto">
              <img
                src={artwork.image}
                alt={artwork.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-primary-300 mb-2">{artwork.category}</p>
                  <h3 className="text-2xl font-playfair font-bold text-white mb-2">
                    {artwork.title}
                  </h3>
                  <p className="text-gray-400">{artwork.artist} • {artwork.year}</p>
                </div>
                <span className="text-2xl font-bold text-gallery-accent">
                  ${artwork.price.toLocaleString()}
                </span>
              </div>
              <p className="text-gray-300 mb-6 line-clamp-2">{artwork.description}</p>
              <div className="flex items-center space-x-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-1 btn-primary flex items-center justify-center space-x-2"
                >
                  <Eye className="w-5 h-5" />
                  <span>View Details</span>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-3 glass-effect rounded-full hover:bg-white/20"
                >
                  <Heart className="w-5 h-5" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-3 glass-effect rounded-full hover:bg-white/20"
                >
                  <ShoppingCart className="w-5 h-5" />
                </motion.button>
              </div>
            </div>
          </div>
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="group relative"
    >
      <Link to={`/artwork/${artwork.id}`}>
        <div className="relative overflow-hidden rounded-2xl glass-effect">
          <div className="aspect-[3/4] overflow-hidden">
            <img
              src={artwork.image}
              alt={artwork.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </div>
          
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <p className="text-sm text-primary-300 mb-2">{artwork.category}</p>
              <h3 className="text-2xl font-playfair font-bold text-white mb-2">
                {artwork.title}
              </h3>
              <p className="text-gray-300 mb-4">{artwork.artist} • {artwork.year}</p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-gallery-accent">
                  ${artwork.price.toLocaleString()}
                </span>
                <div className="flex space-x-2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-3 glass-effect rounded-full hover:bg-white/20"
                  >
                    <Heart className="w-5 h-5" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-3 glass-effect rounded-full hover:bg-white/20"
                  >
                    <ShoppingCart className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>
            </div>
          </div>

          {artwork.available && (
            <div className="absolute top-4 right-4 px-4 py-2 bg-green-500/90 backdrop-blur-sm rounded-full text-sm font-semibold">
              Available
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
};

export default ArtworkCard;
