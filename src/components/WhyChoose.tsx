import React from 'react';
import { CheckCircle, BookOpen, MapPin, Zap } from 'lucide-react';

export const WhyChoose: React.FC = () => {
  const features = [
    {
      icon: <CheckCircle className="w-8 h-8 text-[#C9A96E]" />,
      title: 'Quality Practice Questions',
      description: 'Carefully curated 1000+ MCQs with accurate answers and detailed explanations tailored for state exams.'
    },
    {
      icon: <BookOpen className="w-8 h-8 text-[#C9A96E]" />,
      title: 'Handwritten Revision Notes',
      description: 'Easy-to-review handwritten notes and mind maps for rapid last-minute memorization and concept clarity.'
    },
    {
      icon: <MapPin className="w-8 h-8 text-[#C9A96E]" />,
      title: 'Assam-Focused Preparation',
      description: 'Specialized content covering Assam history, geography, art, culture, polity, and economy for ADRE & APSC.'
    },
    {
      icon: <Zap className="w-8 h-8 text-[#C9A96E]" />,
      title: 'Instant Digital Access',
      description: 'Receive your purchased high-resolution PDF instantly upon secure payment verification with email backup.'
    }
  ];

  return (
    <section className="py-20 bg-[#F8F6F0] text-[#252525] border-y border-[#C9A96E]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest text-[#123D32] font-bold bg-[#C9A96E]/20 px-3.5 py-1.5 rounded-full border border-[#C9A96E]/40">
            The ebookhubs Advantage
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#092C25]">
            Why Choose ebookhubs?
          </h2>
          <p className="text-base text-[#252525]/80 font-light">
            Engineered specifically for serious aspirants seeking top ranks in Assam competitive examinations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feat, idx) => (
            <div 
              key={idx}
              className="bg-white rounded-2xl p-8 border border-[#C9A96E]/30 shadow-lg hover:shadow-2xl hover:border-[#C9A96E] transition-all flex flex-col items-center text-center group"
            >
              <div className="w-16 h-16 rounded-2xl bg-[#092C25] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-md">
                {feat.icon}
              </div>
              <h3 className="text-lg font-serif font-bold text-[#092C25] mb-3">{feat.title}</h3>
              <p className="text-xs sm:text-sm text-[#252525]/70 leading-relaxed font-light">
                {feat.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
