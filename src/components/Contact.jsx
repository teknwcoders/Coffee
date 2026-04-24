import React from 'react';
import contactImg from '../assets/contact_coffee.webp';
import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white flex justify-center">
      <div className="w-full max-w-[90rem] mx-4 sm:mx-6 lg:mx-8">
        <div className="flex flex-col lg:flex-row rounded-[2rem] overflow-hidden shadow-xl min-h-[600px] border border-gray-100">
          
          {/* Left Side: Image */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="w-full lg:w-1/2 relative min-h-[300px] lg:min-h-full"
          >
            <img 
              src={contactImg} 
              alt="Freshly brewed coffee" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/20"></div>
          </motion.div>

          {/* Right Side: Form */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="w-full lg:w-1/2 bg-[#EFE8DF] p-8 md:p-16 flex flex-col justify-center"
          >
            <div className="max-w-md mx-auto w-full space-y-8">
              <div>
                <h2 className="text-3xl font-black text-black uppercase tracking-tight">Get In Touch</h2>
                <p className="mt-2 text-[#4A2E1B]/70 font-medium">Have questions about our export process? We'd love to hear from you.</p>
              </div>

              <form className="space-y-6">
                <div className="space-y-4">
                  {[
                    { id: 'name', label: 'Full Name', type: 'text', placeholder: 'John Doe' },
                    { id: 'email', label: 'Email Address', type: 'email', placeholder: 'john@example.com' },
                  ].map((field, index) => (
                    <motion.div 
                      key={field.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.5 + (index * 0.1) }}
                    >
                      <label htmlFor={field.id} className="block text-xs font-black text-black uppercase tracking-widest mb-2">{field.label}</label>
                      <input 
                        type={field.type} 
                        id={field.id} 
                        placeholder={field.placeholder}
                        className="w-full px-5 py-4 bg-white border border-transparent rounded-xl focus:outline-none focus:ring-2 focus:ring-black transition-all placeholder:text-gray-300"
                      />
                    </motion.div>
                  ))}
                  
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.7 }}
                  >
                    <label htmlFor="message" className="block text-xs font-black text-black uppercase tracking-widest mb-2">Message</label>
                    <textarea 
                      id="message" 
                      rows="4" 
                      placeholder="Your message here..."
                      className="w-full px-5 py-4 bg-white border border-transparent rounded-xl focus:outline-none focus:ring-2 focus:ring-black transition-all placeholder:text-gray-300 resize-none"
                    ></textarea>
                  </motion.div>
                </div>

                <motion.button 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  type="submit" 
                  className="w-full py-5 bg-[#3B2921] text-white rounded-xl font-black uppercase tracking-widest hover:bg-black transition-all shadow-lg"
                >
                  Send Message
                </motion.button>
              </form>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};

export default Contact;
