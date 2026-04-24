import React from 'react';
import img1 from '../assets/download.webp'; // Assumed Clock
import img2 from '../assets/coffee_poster.webp'; // Assumed Blue cup
import img3 from '../assets/download_6.jfif'; // Assumed Gas pump
import img4 from '../assets/coffee_tradition.jfif'; // Assumed small colorful cup
import { motion } from 'framer-motion';

const AboutUs = () => {
  return (
    <section id="about" className="py-24 bg-[#EFE8DF] flex justify-center">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-[90rem] mx-4 sm:mx-6 lg:mx-8 bg-white rounded-[2rem] shadow-sm p-8 md:p-16 lg:p-24"
      >
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          
          {/* Left Side: Asymmetric Image Grid */}
          <div className="w-full lg:w-1/2 flex gap-4 md:gap-6">
            
            {/* Left Column of Grid */}
            <div className="flex flex-col gap-4 md:gap-6 mt-12">
              {/* Clock Image (Tall) */}
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="w-full aspect-[4/5] rounded-xl overflow-hidden shadow-sm bg-[#4A2E1B]"
              >
                <img 
                  src={img1} 
                  alt="Coffee Time" 
                  className="w-full h-full object-cover"
                />
              </motion.div>
              {/* Small Colorful Cup */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="w-2/3 aspect-square rounded-xl overflow-hidden shadow-sm self-end bg-[#F3EBE0]"
              >
                <img 
                  src={img4} 
                  alt="Colorful Coffee" 
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>

            {/* Right Column of Grid */}
            <div className="flex flex-col gap-4 md:gap-6">
              {/* Blue Cup Image (Square-ish) */}
              <motion.div 
                initial={{ opacity: 0, y: -30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="w-full aspect-square rounded-xl overflow-hidden shadow-sm bg-[#4FB4C7]"
              >
                 <img 
                  src={img2} 
                  alt="Coffee Art" 
                  className="w-full h-full object-cover"
                />
              </motion.div>
              {/* Gas Pump Image (Large Square) */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1.1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="w-full aspect-square rounded-xl overflow-hidden shadow-sm bg-[#EFE8DF] origin-top-left z-10"
              >
                <img 
                  src={img3} 
                  alt="Coffee Fuel" 
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>

          </div>

          {/* Right Side: Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="w-full lg:w-1/2 space-y-6 md:pl-8"
          >
            <h2 className="text-4xl md:text-5xl font-black text-black tracking-tight">
              ABOUT US
            </h2>
            <p className="text-[#4A2E1B]/80 text-lg leading-relaxed max-w-lg font-medium">
              We are a coffee export company dedicated to sharing the richness of Ethiopian coffee with the world. From high-altitude farms to international buyers, we focus on quality, sustainability, and long-term partnerships.
            </p>
            <div className="pt-6">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-[#EAE3D9] text-black font-black uppercase tracking-wide text-sm flex items-center justify-center hover:bg-[#dcd5cb] transition-colors" 
                style={{ clipPath: 'polygon(0 0, 90% 0, 100% 100%, 0 100%)', borderRadius: '8px 0 0 8px' }}
              >
                <span className="mr-4">EXPLORE MORE</span>
              </motion.button>
            </div>
          </motion.div>
          
        </div>
      </motion.div>
    </section>
  );
};

export default AboutUs;
