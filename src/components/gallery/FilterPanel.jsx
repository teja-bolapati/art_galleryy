import React from 'react';
import { motion } from 'framer-motion';
import { useArtworkStore } from '../../store/artworkStore';

const FilterPanel = () => {
  const { filterArtworks } = useArtworkStore();

  const categories = [
    'All',
    'Post-Impressionism',
    'Surrealism',
    'Dutch Golden Age',
    'Japanese Ukiyo-e',
    'Art Nouveau',
    'Renaissance',
    'Cubism',
    'Regionalism',
  ];

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      className="glass-effect rounded-2xl p-6 mb-8"
    >
      <h3 className="text-xl font-playfair font-semibold mb-4">Filter by Category</h3>
      <div className="flex flex-wrap gap-3">
        {categories.map((category) => (
          <motion.button
            key={category}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => filterArtworks(category.toLowerCase() === 'all' ? 'all' : category)}
            className="px-6 py-2 glass-effect rounded-full hover:bg-primary-500/20 transition-colors"
          >
            {category}
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
};

export default FilterPanel;
