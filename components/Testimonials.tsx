import React from 'react';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-slate-950">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="grid md:grid-cols-2 gap-8">
          {TESTIMONIALS.map((testimonial, index) => (
            <div key={index} className="bg-gradient-to-br from-slate-900 to-slate-950 p-8 rounded-2xl border border-slate-800 relative">
              <Quote className="absolute top-8 right-8 text-slate-800 w-12 h-12 opacity-50" />
              <div className="flex gap-1 mb-6">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 text-gold-500 fill-gold-500" />
                ))}
              </div>
              <p className="text-slate-300 text-lg italic mb-6 leading-relaxed">"{testimonial.text}"</p>
              <div className="flex items-center gap-4">
                 <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-slate-500 font-bold">
                    {testimonial.author.charAt(0)}
                 </div>
                 <div className="font-bold text-white">{testimonial.author}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;