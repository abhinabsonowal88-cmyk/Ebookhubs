import React, { useState, useEffect } from 'react';
import { FAQ } from '../types';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [openId, setOpenId] = useState<string | null>('faq-1');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/faqs')
      .then(res => res.json())
      .then(data => {
        setFaqs(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load FAQs', err);
        setLoading(false);
      });
  }, []);

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-20 bg-[#F8F6F0] text-[#252525]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest text-[#123D32] font-bold bg-[#C9A96E]/20 px-3.5 py-1.5 rounded-full border border-[#C9A96E]/40">
            Got Questions?
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#092C25]">
            Frequently Asked Questions
          </h2>
          <p className="text-base text-[#252525]/80 font-light">
            Everything you need to know about our study materials, sample previews, and secure digital downloads.
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12 text-[#123D32]">Loading FAQs...</div>
        ) : (
          <div className="space-y-4">
            {faqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div 
                  key={faq.id}
                  className="bg-white rounded-2xl border border-[#C9A96E]/30 shadow-md overflow-hidden transition-all"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#F8F6F0]/50 transition-colors"
                  >
                    <span className="font-serif font-bold text-base text-[#092C25] flex items-center gap-3">
                      <HelpCircle className="w-5 h-5 text-[#C9A96E] shrink-0" />
                      {faq.question}
                    </span>
                    <span className="p-1 rounded-full bg-[#123D32]/10 text-[#092C25] shrink-0">
                      {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-0 text-sm text-[#252525]/80 leading-relaxed font-light border-t border-[#252525]/10 pt-4">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};
