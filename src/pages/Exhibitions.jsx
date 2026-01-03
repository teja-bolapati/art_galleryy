import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Users, ArrowRight } from 'lucide-react';

const Exhibitions = () => {
  const exhibitions = [
    {
      id: 1,
      title: 'Renaissance Masters',
      curator: 'Dr. Maria Rodriguez',
      startDate: '2024-01-15',
      endDate: '2024-03-30',
      location: 'Main Gallery, Floor 2',
      artworks: 45,
      visitors: 12500,
      image: 'https://images.unsplash.com/photo-1577083552431-6e5fd01988ec',
      description: 'A comprehensive collection showcasing the greatest works from the Italian Renaissance period.',
      status: 'ongoing',
    },
    {
      id: 2,
      title: 'Modern Abstract',
      curator: 'James Chen',
      startDate: '2024-02-01',
      endDate: '2024-04-15',
      location: 'Contemporary Wing',
      artworks: 32,
      visitors: 8900,
      image: 'https://images.unsplash.com/photo-1578926078876-58b7ab2f0d05',
      description: 'Exploring the evolution of abstract art from the 20th century to present day.',
      status: 'ongoing',
    },
    {
      id: 3,
      title: 'Asian Art Heritage',
      curator: 'Yuki Tanaka',
      startDate: '2024-03-01',
      endDate: '2024-05-20',
      location: 'East Gallery',
      artworks: 58,
      visitors: 15200,
      image: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9',
      description: 'A journey through centuries of Asian artistic traditions and cultural expressions.',
      status: 'upcoming',
    },
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gallery-dark to-black">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-6xl font-playfair font-bold text-gradient mb-4">
            Current Exhibitions
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Discover our curated exhibitions featuring world-class collections
          </p>
        </motion.div>

        <div className="space-y-8">
          {exhibitions.map((exhibition, index) => (
            <motion.div
              key={exhibition.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="glass-effect rounded-3xl overflow-hidden hover:bg-white/10 transition-all duration-300"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="relative h-80 lg:h-auto">
                  <img
                    src={exhibition.image}
                    alt={exhibition.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`px-4 py-2 rounded-full text-sm font-semibold backdrop-blur-sm ${
                      exhibition.status === 'ongoing' 
                        ? 'bg-green-500/80 text-white' 
                        : 'bg-blue-500/80 text-white'
                    }`}>
                      {exhibition.status === 'ongoing' ? 'Now Showing' : 'Coming Soon'}
                    </span>
                  </div>
                </div>

                <div className="p-8 flex flex-col justify-between">
                  <div>
                    <h2 className="text-4xl font-playfair font-bold text-white mb-4">
                      {exhibition.title}
                    </h2>
                    <p className="text-gray-300 mb-6 leading-relaxed">
                      {exhibition.description}
                    </p>

                    <div className="space-y-4 mb-6">
                      <div className="flex items-center space-x-3 text-gray-400">
                        <Calendar className="w-5 h-5 text-primary-400" />
                        <span>
                          {new Date(exhibition.startDate).toLocaleDateString()} - {new Date(exhibition.endDate).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex items-center space-x-3 text-gray-400">
                        <MapPin className="w-5 h-5 text-primary-400" />
                        <span>{exhibition.location}</span>
                      </div>
                      <div className="flex items-center space-x-3 text-gray-400">
                        <Users className="w-5 h-5 text-primary-400" />
                        <span>Curated by {exhibition.curator}</span>
                      </div>
                    </div>

                    <div className="flex space-x-8 mb-6">
                      <div>
                        <p className="text-3xl font-bold text-gradient">{exhibition.artworks}</p>
                        <p className="text-sm text-gray-400">Artworks</p>
                      </div>
                      <div>
                        <p className="text-3xl font-bold text-gradient">{exhibition.visitors.toLocaleString()}</p>
                        <p className="text-sm text-gray-400">Visitors</p>
                      </div>
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="btn-primary flex items-center justify-center space-x-2"
                  >
                    <span>View Exhibition</span>
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Exhibitions;
