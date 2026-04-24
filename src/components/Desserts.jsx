import React from 'react';
import cookies from '../assets/cookies.jfif';
import kolo from '../assets/kolo.jfif';
import donuts from '../assets/download_3.jfif';
import ambasha from '../assets/ambasha.jfif';
import { Heart } from 'lucide-react';
import { motion } from 'framer-motion';

const DessertCard = ({ name, description, price, image, index }) => (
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

const Desserts = () => {
  const desserts = [
    {
      id: 1,
      name: 'Cookies',
      description: 'Freshly Baked Cookies With A Perfect Balance Of Crunch And Softness.',
      price: '99',
      image: cookies
    },
    {
      id: 2,
      name: 'Ethiopian Kolo',
      description: 'A Traditional Ethiopian Snack Made From Roasted Grains And Legumes.',
      price: '199',
      image: kolo
    },
    {
      id: 3,
      name: 'Donuts',
      description: 'Soft, Fluffy Donuts Prepared Fresh And Finished With Classic Or Modern Toppings.',
      price: '199',
      image: donuts
    },
    {
      id: 4,
      name: 'Ethiopian Ambasha',
      description: 'A Traditional Ethiopian Bread With A Soft Texture And Lightly Sweet Flavor.',
      price: '199',
      image: ambasha
    }
  ];

  return (
    <section id="desserts" className="pt-12 pb-24 bg-transparent">
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="text-2xl md:text-[2rem] font-black text-[#8E5A3F] uppercase tracking-wide">Our Special Dessert</h2>
        </motion.div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {desserts.map((item, index) => (
            <DessertCard key={item.id} {...item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Desserts;
