import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { EXPERIENCE } from '../constants';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-slate-900/50">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Professional Background</h2>
        </div>

        <div className="space-y-12 relative">
            {/* Vertical Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-slate-800 -translate-x-1/2 hidden md:block" />

            {EXPERIENCE.map((job, index) => (
                <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className={`flex flex-col md:flex-row gap-8 items-start ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
                >
                    {/* Timeline Dot (Desktop) */}
                    <div className="absolute left-1/2 top-0 w-4 h-4 bg-gold-500 rounded-full -translate-x-1/2 translate-y-1.5 shadow-[0_0_15px_rgba(245,158,11,0.5)] hidden md:block relative" />

                    {/* Content Card */}
                    <div className="flex-1 w-full">
                        <div className="bg-slate-950 p-8 rounded-2xl border border-slate-800 hover:border-gold-500/30 transition-all relative">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-2 bg-slate-900 rounded-lg">
                                    <Briefcase className="w-5 h-5 text-gold-500" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white">{job.role}</h3>
                                    <div className="text-gold-500 text-sm font-medium">{job.company}</div>
                                </div>
                            </div>
                            <ul className="space-y-2">
                                {job.description.map((desc, i) => (
                                    <li key={i} className="flex items-start text-slate-400 text-sm">
                                        <span className="mr-2 mt-1.5 w-1.5 h-1.5 bg-slate-600 rounded-full flex-shrink-0" />
                                        {desc}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                    
                    {/* Spacer for alignment */}
                    <div className="flex-1 hidden md:block" />
                </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;