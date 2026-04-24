import React from 'react';
import jebenaImg from '../assets/jebena_1.png';
import jebena2Img from '../assets/jebena_2.png';
import download_0 from '../assets/download_0.png';
import kettleImg from '../assets/kettle.png';
import mokaPotImg from '../assets/moka_pot.png';
import dinnerwareImg from '../assets/dinnerware.png';
import jebena3Img from '../assets/jebena_3.png';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-[110vh] pt-32 flex flex-col items-center justify-start overflow-hidden bg-[#EFE8DF]">

      <div className="relative z-10 w-full max-w-[90rem] mx-auto px-4 flex flex-col items-center text-center mt-12 md:mt-20">
        
        {/* Massive Typography & Center Jebena */}
        <div className="relative w-full flex justify-center h-[500px] mb-8">
          
          {/* JEBENA BUNA Text Layer (Behind Image) */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full flex flex-col leading-[0.8] tracking-tight z-0"
          >
            <h1 className="text-[15vw] md:text-[14rem] font-black text-[#4A2E1B] uppercase mx-auto">
              JEBENA
            </h1>
            <h1 className="text-[15vw] md:text-[14rem] font-black text-white uppercase mx-auto">
              BUNA
            </h1>
          </motion.div>
          
          {/* Central Featured Jebena - Overlapping */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
            className="absolute top-[10%] z-10 w-[350px] h-[500px] md:w-[450px] md:h-[650px] flex items-center justify-center transform hover:scale-105 transition-transform duration-700 ease-out"
          >
            <img 
              src={jebenaImg} 
              alt="Ethiopian Jebena" 
              className="object-contain drop-shadow-2xl w-full h-full mix-blend-multiply"
              style={{ filter: "drop-shadow(0 20px 30px rgba(0,0,0,0.3))" }}
            />
          </motion.div>

          {/* Stroked Text Layer (In Front of Image) */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full flex flex-col leading-[0.8] tracking-tight z-20 pointer-events-none"
          >
            <h1 className="text-[15vw] md:text-[14rem] font-black uppercase mx-auto opacity-0">
              JEBENA
            </h1>
            <h1 className="text-[15vw] md:text-[14rem] font-black uppercase mx-auto" style={{ WebkitTextStroke: '2px white', color: 'transparent' }}>
              BUNA
            </h1>
          </motion.div>
        </div>

        {/* Tools Row */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="relative z-20 mt-32 md:mt-48 w-full flex justify-center gap-3 md:gap-5 overflow-x-auto pb-8 px-4"
        >
          {[
            { id: 1, img: jebena2Img },
            { id: 2, img: download_0 },
            { id: 3, img: jebena3Img },
            { id: 4, img: kettleImg },
            { id: 5, img: dinnerwareImg },
            { id: 6, img: mokaPotImg }
          ].map((tool, index) => (
            <motion.div 
              key={tool.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.6 + (index * 0.1) }}
              className="shrink-0 w-24 h-24 md:w-[120px] md:h-[120px] bg-[#E1D4C3] rounded-3xl flex items-center justify-center border-2 border-white cursor-pointer group hover:-translate-y-2 transition-transform duration-300 shadow-sm"
            >
              <img 
                src={tool.img} 
                alt="Brewing Tool" 
                className="w-3/4 h-3/4 object-contain group-hover:scale-110 transition-transform duration-500 mix-blend-multiply" 
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Subtitle */}
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1 }}
          className="relative z-20 mt-4 text-base md:text-[1.1rem] text-[#4A2E1B] max-w-4xl mx-auto font-medium leading-relaxed px-4"
        >
          We export premium Ethiopian coffee, carefully sourced from smallholder farmers and delivered to international markets with quality, transparency, and trust.
        </motion.p>

        {/* Action Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="relative z-20 mt-8 mb-16 flex flex-col sm:flex-row gap-6 justify-center"
        >
          <button className="px-10 py-4 bg-[#E1D4C3] text-[#4A2E1B] rounded-[2rem] font-black uppercase text-sm tracking-wide shadow-sm hover:bg-[#d6c7b2] transform hover:-translate-y-1 transition-all duration-300">
            Explore Our Coffee
          </button>
          <button className="px-10 py-4 bg-[#E1D4C3] text-[#4A2E1B] rounded-[2rem] font-black uppercase text-sm tracking-wide shadow-sm hover:bg-[#d6c7b2] transform hover:-translate-y-1 transition-all duration-300">
            Contact Export Team
          </button>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
