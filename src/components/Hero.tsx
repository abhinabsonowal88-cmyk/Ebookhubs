import React from 'react';
import { ArrowRight, BookOpen, CheckCircle, ShieldCheck, Download, Award } from 'lucide-react';

interface HeroProps {
  setCurrentView: (view: string) => void;
  onExploreClick: () => void;
  onPreviewClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ setCurrentView, onExploreClick, onPreviewClick }) => {
  return (
    <section className="relative bg-gradient-to-b from-[#092C25] via-[#123D32] to-[#092C25] text-[#F8F6F0] py-20 lg:py-28 overflow-hidden border-b border-[#C9A96E]/20">
      
      {/* Decorative background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#C9A96E]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C9A96E]/15 border border-[#C9A96E]/40 text-[#C9A96E] text-xs font-semibold tracking-wider uppercase">
              <Award className="w-4 h-4" /> Assam's Premier Digital Study Materials
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight leading-tight text-white">
              Prepare Better. <span className="text-[#C9A96E] italic">Achieve More.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#F8F6F0]/90 max-w-2xl mx-auto lg:mx-0 font-light leading-relaxed">
              Premium handwritten notes and carefully curated MCQs designed to help you excel in ADRE, Assam Police, APSC, and all competitive examinations in Assam.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <button
                onClick={onExploreClick}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#C9A96E] text-[#092C25] font-bold text-sm tracking-wide uppercase hover:bg-[#d4b578] shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-2 group"
              >
                Explore Ebooks
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button
                onClick={onPreviewClick}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#123D32] border border-[#C9A96E]/50 text-[#F8F6F0] font-semibold text-sm tracking-wide uppercase hover:bg-[#092C25] hover:border-[#C9A96E] transition-all flex items-center justify-center gap-2"
              >
                Preview Samples
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-[#C9A96E]/20">
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <CheckCircle className="w-4 h-4 text-[#C9A96E] shrink-0" />
                <span className="text-xs font-medium text-[#F8F6F0]/90">1000+ MCQs</span>
              </div>
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <CheckCircle className="w-4 h-4 text-[#C9A96E] shrink-0" />
                <span className="text-xs font-medium text-[#F8F6F0]/90">Handwritten Notes</span>
              </div>
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <Download className="w-4 h-4 text-[#C9A96E] shrink-0" />
                <span className="text-xs font-medium text-[#F8F6F0]/90">Instant PDF Download</span>
              </div>
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <ShieldCheck className="w-4 h-4 text-[#C9A96E] shrink-0" />
                <span className="text-xs font-medium text-[#F8F6F0]/90">Secure Razorpay</span>
              </div>
            </div>

          </div>

          {/* Right Visual Ebook Mockups */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="absolute -inset-2 bg-gradient-to-r from-[#C9A96E] to-[#123D32] rounded-2xl blur-xl opacity-30 animate-pulse" />
              
              <div className="relative bg-[#123D32] border border-[#C9A96E]/40 rounded-2xl p-6 shadow-2xl space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-widest text-[#C9A96E] font-bold">Ebookhubs Collection</span>
                  <span className="px-2.5 py-1 rounded bg-[#092C25] text-[#C9A96E] text-xs font-bold">PDF Format</span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[#092C25] p-3 rounded-xl border border-[#C9A96E]/30 shadow-lg transform -rotate-2 hover:rotate-0 transition-transform">
                    <img 
                      src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=400" 
                      alt="Assamese GK Cover" 
                      className="w-full h-36 object-cover rounded-lg mb-2"
                    />
                    <div className="text-xs font-serif font-bold text-white truncate">General Knowledge</div>
                    <div className="text-[10px] text-[#C9A96E]">অসমীয়া মাধ্যম</div>
                  </div>

                  <div className="bg-[#092C25] p-3 rounded-xl border border-[#C9A96E]/30 shadow-lg transform rotate-2 hover:rotate-0 transition-transform">
                    <img 
                      src="https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=400" 
                      alt="English GK Cover" 
                      className="w-full h-36 object-cover rounded-lg mb-2"
                    />
                    <div className="text-xs font-serif font-bold text-white truncate">General Knowledge</div>
                    <div className="text-[10px] text-[#C9A96E]">English Medium</div>
                  </div>
                </div>

                <div className="bg-[#092C25]/80 p-4 rounded-xl border border-[#C9A96E]/20 text-center">
                  <p className="text-xs text-[#F8F6F0]/80 italic">
                    "Trusted by thousands of successful candidates across all districts of Assam."
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
