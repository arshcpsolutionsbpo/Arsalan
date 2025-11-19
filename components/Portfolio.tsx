import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { PORTFOLIO } from '../constants';

const Portfolio: React.FC = () => {
  return (
    <section id="portfolio" className="py-24 bg-slate-950">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Shopify Stores I’ve Built or Enhanced</h2>
          <p className="text-slate-400">A selection of high-performing e-commerce projects.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {PORTFOLIO.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="group relative bg-slate-900 rounded-2xl overflow-hidden border border-slate-800"
            >
              {/* Image Container */}
              <div className="aspect-[4/3] overflow-hidden relative">
                <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-slate-900/0 transition-colors z-10" />
                <img 
                  src={project.image} 
                  alt={project.name} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                {/* Overlay Button */}
                <div className="absolute inset-0 bg-slate-950/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-20">
                  <a 
                    href={project.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-6 py-3 bg-gold-500 text-slate-950 rounded-full font-bold hover:bg-white transition-colors"
                  >
                    View Website <ExternalLink className="ml-2 w-4 h-4" />
                  </a>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-6 border-t border-slate-800">
                <h3 className="text-lg font-bold text-white mb-1">{project.name}</h3>
                <p className="text-sm text-slate-500">Shopify Development</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;