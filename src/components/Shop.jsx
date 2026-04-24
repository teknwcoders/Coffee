import React from 'react';
import yirgacheffe from '../assets/download_1.webp';
import sidamo from '../assets/download_2.webp';
import harar from '../assets/download.webp';
import guji from '../assets/coffee_poster.webp';
import { Heart } from 'lucide-react';
import { motion } from 'framer-motion';

const ProductCard = ({ name, description, price, image, index }) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    className="bg-[#E4D5C7] rounded-2xl p-3 shadow-sm hover:-translate-y-1 transition-transform duration-300"
  >
    <div className="relative aspect-[4/5] overflow-hidden rounded-xl mb-4 group">
      <img 
        src={image} 
        alt={name} 
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
      />
      <button className="absolute top-3 right-3 text-white/80 hover:text-white transition-colors">
        <Heart className="w-5 h-5" strokeWidth={2} />
      </button>
    </div>
    <div className="px-1">
      <h4 className="text-[1.1rem] font-black text-black leading-tight mb-1">{name}</h4>
      <p className="text-[0.65rem] text-black/70 leading-snug mb-4 min-h-[2.5rem]">
        {description}
      </p>
      <div className="flex justify-between items-center">
        <span className="text-[0.95rem] font-black text-black">ETB . {price}</span>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-4 py-1.5 bg-[#3B2921] text-white rounded-md text-[0.7rem] font-bold tracking-wider hover:bg-black transition-colors shadow-sm"
        >
          Order Now
        </motion.button>
      </div>
    </div>
  </motion.div>
);

const Shop = () => {
  const products = [
    {
      id: 1,
      name: 'Yirgacheffe Coffee',
      description: 'Known Worldwide As A Premium Specialty Coffee With A Clean And Elegant Taste.',
      price: '199',
      image: yirgacheffe
    },
    {
      id: 2,
      name: 'Sidamo Coffee',
      description: 'Popular For Its Smooth Flavor And Consistent Quality.',
      price: '199',
      image: sidamo
    },
    {
      id: 3,
      name: 'Harrar Coffee',
      description: 'Famous For Its Strong Aroma And Unique Natural Processing.',
      price: '199',
      image: harar
    },
    {
      id: 4,
      name: 'Guji Coffee',
      description: 'Highly Valued In The Specialty Coffee Market.',
      price: '199',
      image: guji
    }
  ];

  return (
    <section id="shop" className="pt-24 pb-12 bg-transparent">
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="text-2xl md:text-[2rem] font-black text-[#8E5A3F] uppercase tracking-wide">Shop Our Special Coffee</h2>
        </motion.div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {products.map((product, index) => (
            <ProductCard key={product.id} {...product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Shop;
