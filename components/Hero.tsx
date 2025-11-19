import React from 'react';
import { motion } from 'framer-motion';
import { HERO_CONTENT } from '../constants';
import Button from './Button';

const Hero: React.FC = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-12 px-6 overflow-hidden bg-slate-950">
      {/* Background gradients */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl translate-y-1/2 pointer-events-none" />

      <div className="container mx-auto max-w-7xl grid lg:grid-cols-2 gap-12 items-center z-10">
        {/* Left Text */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div className="space-y-2">
            <h2 className="text-gold-500 font-semibold tracking-wider uppercase text-sm">
              {HERO_CONTENT.name}
            </h2>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Professional <span className="text-gold-500">Shopify Store</span> Developer & Manager
            </h1>
          </div>
          
          <p className="text-slate-400 text-lg leading-relaxed max-w-xl">
            {HERO_CONTENT.description}
          </p>

          <div className="flex flex-wrap gap-4">
            {HERO_CONTENT.stats.map((stat, index) => (
              <div key={index} className="bg-slate-900/50 border border-slate-800 p-4 rounded-xl backdrop-blur-sm min-w-[140px]">
                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-xs text-slate-500 uppercase tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="pt-4">
            <Button onClick={scrollToContact} withIcon>Start Your Project</Button>
          </div>
        </motion.div>

        {/* Right Image Placeholder */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="aspect-square rounded-3xl overflow-hidden border-2 border-slate-800 relative group">
             <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/80 to-transparent z-10" />
            <img 
              src="https://picsum.photos/800/800?grayscale" 
              alt="Arsalan Yousaf" 
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
            />
            
            {/* Floating Badge */}
            <div className="absolute bottom-8 left-8 right-8 z-20 bg-slate-900/90 border border-gold-500/30 p-4 rounded-2xl backdrop-blur-md shadow-xl">
              <p className="text-white font-medium text-center">"I build high-converting stores that help brands scale."</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;