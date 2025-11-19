import React from 'react';
import { motion } from 'framer-motion';
import { PROCESS } from '../constants';

const Process: React.FC = () => {
  return (
    <section id="process" className="py-24 bg-slate-950 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 w-full h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent -translate-x-1/2" />
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="text-center mb-16">
           <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">My Proven Workflow</h2>
           <p className="text-slate-400">From strategy to scale, a streamlined path to success.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative"
              >
                <div className="bg-slate-900/50 p-8 rounded-3xl border border-slate-800 h-full hover:bg-slate-900 transition-colors">
                  <div className="absolute -top-4 -left-2 text-6xl font-bold text-slate-800/30 select-none pointer-events-none">
                    0{index + 1}
                  </div>
                  <div className="mb-6 inline-block p-3 bg-slate-950 rounded-xl border border-slate-800">
                    <Icon className="w-6 h-6 text-gold-500" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Process;