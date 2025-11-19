import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { ABOUT_CONTENT } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-slate-950">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              {ABOUT_CONTENT.title}
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed mb-8">
              {ABOUT_CONTENT.paragraph}
            </p>
            
            <div className="space-y-4">
              {ABOUT_CONTENT.highlights.map((highlight, index) => (
                <div key={index} className="flex items-center space-x-4 p-4 bg-slate-900 rounded-xl border border-slate-800 hover:border-gold-500/50 transition-colors">
                  <div className="bg-gold-500/10 p-2 rounded-full">
                    <CheckCircle2 className="w-6 h-6 text-gold-500" />
                  </div>
                  <span className="text-white font-medium">{highlight}</span>
                </div>
              ))}
            </div>
          </motion.div>

           <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:w-1/2 relative"
          >
             <div className="absolute inset-0 bg-gold-500/20 blur-3xl rounded-full" />
             <div className="relative bg-slate-900 border border-slate-800 p-8 rounded-2xl">
                <div className="flex items-center gap-4 mb-6">
                    <div className="h-3 w-3 rounded-full bg-red-500" />
                    <div className="h-3 w-3 rounded-full bg-yellow-500" />
                    <div className="h-3 w-3 rounded-full bg-green-500" />
                </div>
                <div className="space-y-4 font-mono text-sm">
                    <div className="text-slate-500">// Shopify & E-Commerce Expertise</div>
                    <div className="text-purple-400">const <span className="text-yellow-400">arsalan</span> = <span className="text-blue-400">new</span> <span className="text-green-400">Expert</span>({'{'}</div>
                    <div className="pl-4 text-white">expertise: <span className="text-orange-400">['Dev', 'Design', 'Growth']</span>,</div>
                    <div className="pl-4 text-white">experience: <span className="text-orange-400">'3+ Years'</span>,</div>
                    <div className="pl-4 text-white">managed: <span className="text-orange-400">'80+ Specialists'</span></div>
                    <div className="text-purple-400">{'}'});</div>
                    <div className="text-blue-400 mt-4">arsalan.optimizeStore();</div>
                    <div className="text-green-400"> > "Conversion Rate Increased 🚀"</div>
                </div>
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;