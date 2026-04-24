import React, { useState } from 'react';
import img1 from '../assets/coffee_tradition.jfif';
import img2 from '../assets/download_1.webp';
import img3 from '../assets/download_2.jfif';
import { motion } from 'framer-motion';

const CoffeeRegions = () => {
  const [activeFilter, setActiveFilter] = useState('YIRGACHEFFE');
  
  const filters = ['YIRGACHEFFE', 'SIDAMO', 'HARRAR', 'GUJI', 'LIMU', 'JIMMA'];

  return (
    <section id="regions" className="relative py-24 bg-[#EFE8DF] overflow-hidden">
      
      <div className="relative z-10 max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto mb-10 space-y-4"
        >
          <h2 className="text-3xl md:text-[2.5rem] font-black text-[#5C3A21] uppercase tracking-wide">
            COFFEE REGIONS
          </h2>
          <p className="text-black/80 text-base md:text-lg leading-relaxed font-medium capitalize">
            Ethiopia Is The Birthplace Of Coffee And Is Known For Its Rich Diversity Of Coffee-Growing Regions. Each Region Produces Coffee With Unique Flavors Influenced By Altitude, Climate, And Traditional Farming Practices.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-3 mb-16"
        >
          {filters.map((filter) => (
            <motion.button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-2 rounded-full text-xs font-black transition-all duration-300 shadow-sm ${
                activeFilter === filter 
                  ? 'bg-white text-black ring-2 ring-[#5C3A21]/20' 
                  : 'bg-white text-black hover:bg-white/80'
              }`}
            >
              {filter}
            </motion.button>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10 px-4 md:px-12">
          {[img1, img2, img3].map((img, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 + (index * 0.1) }}
              className="w-full aspect-[2/3] md:aspect-[5/8] rounded-[2rem] overflow-hidden shadow-sm hover:-translate-y-2 transition-transform duration-500"
            >
              <img 
                src={img} 
                alt={`Coffee Region ${index + 1}`} 
                className="w-full h-full object-cover"
              />
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default CoffeeRegions;
