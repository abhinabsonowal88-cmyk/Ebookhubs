import React, { useState, useEffect } from 'react';
import { Testimonial } from '../types';
import { Star, ShieldCheck, Quote } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/testimonials')
      .then(res => res.json())
      .then(data => {
        setTestimonials(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load testimonials', err);
        setLoading(false);
      });
  }, []);

  if (!loading && testimonials.length === 0) {
    return null;
  }

  return (
    <section className="py-20 bg-[#123D32] text-[#F8F6F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest text-[#C9A96E] font-bold bg-[#092C25] px-3.5 py-1.5 rounded-full border border-[#C9A96E]/40">
            Student Success Stories
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white">
            Trusted by Successful Aspirants
          </h2>
          <p className="text-base text-[#F8F6F0]/80 font-light">
            Real feedback from students who achieved their career goals with ebookhubs study materials.
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12 text-[#C9A96E]">Loading testimonials...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((test) => (
              <div 
                key={test.id}
                className="bg-[#092C25] rounded-2xl p-8 border border-[#C9A96E]/30 shadow-xl flex flex-col justify-between relative group hover:border-[#C9A96E] transition-all"
              >
                <div className="absolute top-6 right-6 text-[#C9A96E]/30 group-hover:text-[#C9A96E]/60 transition-colors">
                  <Quote className="w-10 h-10" />
                </div>

                <div className="space-y-4 mb-6 relative z-10">
                  <div className="flex items-center gap-1 text-[#C9A96E]">
                    {[...Array(test.rating || 5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-[#F8F6F0]/90 leading-relaxed font-light italic">
                    "{test.comment}"
                  </p>
                </div>

                <div className="pt-4 border-t border-[#C9A96E]/20 flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-serif font-bold text-white">{test.name}</h4>
                    <span className="text-xs text-[#C9A96E]">{test.exam}</span>
                  </div>
                  {test.verified && (
                    <div className="flex items-center gap-1 text-[11px] text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded-full border border-emerald-500/30">
                      <ShieldCheck className="w-3.5 h-3.5" /> Verified Buyer
                    </div>
                  )}
                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
