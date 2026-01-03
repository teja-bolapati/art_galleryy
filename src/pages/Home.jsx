import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Palette, Eye, Award, Users } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hero from '../components/home/Hero';
import FeaturedArtworks from '../components/home/FeaturedArtworks';
import VirtualTourPreview from '../components/home/VirtualTourPreview';
import Statistics from '../components/home/Statistics';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const featuresRef = useRef(null);

  useEffect(() => {
    const features = featuresRef.current?.querySelectorAll('.feature-card');
    
    if (features) {
      gsap.fromTo(
        features,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          scrollTrigger: {
            trigger: featuresRef.current,
            start: 'top 80%',
          },
        }
      );
    }
  }, []);

  const features = [
    {
      icon: Palette,
      title: 'Curated Collections',
      description: 'Explore carefully selected artworks from renowned artists worldwide',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Eye,
      title: 'Virtual Tours',
      description: 'Immerse yourself in 3D gallery experiences from anywhere',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Award,
      title: 'Cultural History',
      description: 'Learn the stories and significance behind each masterpiece',
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: Users,
      title: 'Artist Community',
      description: 'Connect with artists and collectors in our vibrant community',
      color: 'from-green-500 to-emerald-500',
    },
  ];

  return (
    <div className="min-h-screen">
      <Hero />
      
      {/* Features Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gallery-dark to-black">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-playfair font-bold text-gradient mb-4">
              Why Choose Artisan Gallery
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Experience art like never before with our cutting-edge platform
            </p>
          </motion.div>

          <div ref={featuresRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -10 }}
                className="feature-card glass-effect rounded-2xl p-8 hover:bg-white/10 transition-all duration-300"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-playfair font-semibold mb-3 text-white">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <FeaturedArtworks />
      <VirtualTourPreview />
      <Statistics />

      {/* CTA Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-600/20 to-gallery-accent/20 blur-3xl"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-effect rounded-3xl p-12"
          >
            <h2 className="text-5xl font-playfair font-bold text-gradient mb-6">
              Start Your Art Journey Today
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Join thousands of art enthusiasts exploring the world's finest collections
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/gallery">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-primary flex items-center space-x-2"
                >
                  <span>Explore Gallery</span>
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>
              <Link to="/virtual-tour">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-secondary"
                >
                  Take Virtual Tour
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
