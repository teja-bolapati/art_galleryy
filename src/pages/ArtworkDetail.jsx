import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Heart, ShoppingCart, Share2, Download, Maximize2 } from 'lucide-react';
import { useArtworkStore } from '../store/artworkStore';

const ArtworkDetail = () => {
  const { id } = useParams();
  const { artworks } = useArtworkStore();
  const artwork = artworks.find(art => art.id === parseInt(id));

  if (!artwork) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center">
        <p className="text-2xl text-gray-400">Artwork not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gallery-dark to-black">
      <div className="max-w-7xl mx-auto">
        <Link to="/gallery">
          <motion.button
            whileHover={{ scale: 1.05, x: -5 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-2 text-gray-400 hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Gallery</span>
          </motion.button>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative group"
          >
            <div className="relative glass-effect rounded-3xl overflow-hidden">
              <img
                src={artwork.image}
                alt={artwork.title}
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute top-4 right-4 flex space-x-2">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-3 glass-effect rounded-full hover:bg-white/20"
                >
                  <Maximize2 className="w-5 h-5" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-3 glass-effect rounded-full hover:bg-white/20"
                >
                  <Download className="w-5 h-5" />
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Details Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div>
              <span className="inline-block px-4 py-2 glass-effect rounded-full text-sm font-semibold text-primary-300 mb-4">
                {artwork.category}
              </span>
              <h1 className="text-5xl font-playfair font-bold text-gradient mb-4">
                {artwork.title}
              </h1>
              <p className="text-2xl text-gray-300 mb-6">
                {artwork.artist} • {artwork.year}
              </p>
            </div>

            <div className="glass-effect rounded-2xl p-6 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Medium</span>
                <span className="text-white font-semibold">{artwork.medium}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Dimensions</span>
                <span className="text-white font-semibold">{artwork.dimensions}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Status</span>
                <span className={`px-4 py-1 rounded-full text-sm font-semibold ${
                  artwork.available ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                }`}>
                  {artwork.available ? 'Available' : 'Sold'}
                </span>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-playfair font-bold mb-4">Description</h2>
              <p className="text-gray-300 leading-relaxed">{artwork.description}</p>
            </div>

            <div className="glass-effect rounded-2xl p-6">
              <h2 className="text-2xl font-playfair font-bold mb-4">Cultural History</h2>
              <p className="text-gray-300 leading-relaxed">{artwork.culturalHistory}</p>
            </div>

            <div className="flex items-center justify-between glass-effect rounded-2xl p-6">
              <div>
                <p className="text-gray-400 mb-2">Price</p>
                <p className="text-4xl font-bold text-gallery-accent">
                  ${artwork.price.toLocaleString()}
                </p>
              </div>
              <div className="flex space-x-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-4 glass-effect rounded-full hover:bg-white/20"
                >
                  <Heart className="w-6 h-6" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-4 glass-effect rounded-full hover:bg-white/20"
                >
                  <Share2 className="w-6 h-6" />
                </motion.button>
              </div>
            </div>

            {artwork.available && (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full btn-primary flex items-center justify-center space-x-3 text-lg py-6"
              >
                <ShoppingCart className="w-6 h-6" />
                <span>Add to Cart</span>
              </motion.button>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ArtworkDetail;
