import React from 'react';
import { Mail, Phone, Linkedin } from 'lucide-react';
import { CONTACT_INFO } from '../constants';
import Button from './Button';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-slate-900">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Info */}
          <div>
            <h2 className="text-4xl font-bold text-white mb-6">Let’s Build Something Amazing</h2>
            <p className="text-slate-400 text-lg mb-12">
              Ready to scale your e-commerce business? Reach out for a free consultation and let's discuss how we can improve your store's performance.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 bg-gold-500/10 rounded-full flex items-center justify-center">
                  <Phone className="w-6 h-6 text-gold-500" />
                </div>
                <div>
                  <div className="text-sm text-slate-500 uppercase tracking-wider">Phone</div>
                  <div className="text-white font-medium text-lg">{CONTACT_INFO.phone}</div>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <div className="w-12 h-12 bg-gold-500/10 rounded-full flex items-center justify-center">
                  <Mail className="w-6 h-6 text-gold-500" />
                </div>
                <div>
                  <div className="text-sm text-slate-500 uppercase tracking-wider">Email</div>
                  <div className="text-white font-medium text-lg">{CONTACT_INFO.email}</div>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <div className="w-12 h-12 bg-gold-500/10 rounded-full flex items-center justify-center">
                  <Linkedin className="w-6 h-6 text-gold-500" />
                </div>
                <div>
                  <div className="text-sm text-slate-500 uppercase tracking-wider">LinkedIn</div>
                  <a href={`https://${CONTACT_INFO.linkedin}`} target="_blank" rel="noreferrer" className="text-white font-medium text-lg hover:text-gold-500 transition-colors">
                    Connect on LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-slate-950 p-8 md:p-10 rounded-3xl border border-slate-800 shadow-2xl">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Name</label>
                <input 
                  type="text" 
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-all"
                  placeholder="Your Name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Email</label>
                <input 
                  type="email" 
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-all"
                  placeholder="email@example.com"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">Store URL (Optional)</label>
                    <input 
                      type="text" 
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-all"
                      placeholder="mystore.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">Project Type</label>
                    <select className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-all">
                        <option>Development</option>
                        <option>Redesign</option>
                        <option>Management</option>
                        <option>Consultation</option>
                    </select>
                  </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Message</label>
                <textarea 
                  rows={4}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-all"
                  placeholder="Tell me about your project..."
                ></textarea>
              </div>
              <Button className="w-full">Get a Free Consultation</Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;