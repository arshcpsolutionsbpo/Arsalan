import React from 'react';
import { Linkedin, Mail } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 py-12">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="text-slate-500 text-sm text-center md:text-left">
          © 2025 Arsalan Yousaf — Shopify Store Developer, Designer & E-Commerce Manager. All rights reserved.
        </div>

        <div className="flex items-center space-x-6">
           <a 
            href={`mailto:${CONTACT_INFO.email}`} 
            className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-gold-500 hover:text-slate-950 transition-all duration-300"
            aria-label="Email"
           >
             <Mail className="w-5 h-5" />
           </a>
           <a 
            href={`https://${CONTACT_INFO.linkedin}`} 
            target="_blank"
            rel="noreferrer"
            className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-gold-500 hover:text-slate-950 transition-all duration-300"
            aria-label="LinkedIn"
           >
             <Linkedin className="w-5 h-5" />
           </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;