import React from 'react';
import { BookOpen, ShieldCheck, Award, Users } from 'lucide-react';

interface AboutUsProps {
  setCurrentView: (view: string) => void;
}

export const AboutUs: React.FC<AboutUsProps> = ({ setCurrentView }) => {
  return (
    <div className="bg-[#F8F6F0] text-[#252525] py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="text-center space-y-4">
          <span className="text-xs uppercase tracking-widest text-[#123D32] font-bold bg-[#C9A96E]/20 px-3.5 py-1.5 rounded-full border border-[#C9A96E]/40">
            About ebookhubs
          </span>
          <h1 className="text-4xl font-serif font-bold text-[#092C25]">
            Empowering Assam's Aspirants
          </h1>
          <p className="text-base text-[#252525]/80 font-light max-w-2xl mx-auto">
            ebookhubs is a premier digital publishing brand dedicated to providing high-quality handwritten revision notes, curated MCQs, and structured PDF study materials for competitive examinations in Assam.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#C9A96E]/30 shadow-xl space-y-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-serif font-bold text-[#092C25]">Our Mission</h3>
            <p className="text-sm text-[#252525]/80 leading-relaxed font-light">
              We strive to bridge the gap between aspirants and top-tier examination success by offering meticulously crafted study guides, accurate factual notes in Assamese and English, and seamless digital access. Whether you are preparing for ADRE Grades III & IV, Assam Police Constable & SI, or APSC, our materials give you the definitive edge.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#252525]/10">
            <div className="text-center p-4 bg-[#F8F6F0] rounded-2xl border border-[#C9A96E]/30">
              <div className="w-10 h-10 rounded-xl bg-[#092C25] text-[#C9A96E] flex items-center justify-center mx-auto mb-3">
                <Award className="w-5 h-5" />
              </div>
              <h4 className="font-serif font-bold text-base text-[#092C25]">1000+ MCQs</h4>
              <p className="text-xs text-[#252525]/70 mt-1">Curated with explanations</p>
            </div>
            <div className="text-center p-4 bg-[#F8F6F0] rounded-2xl border border-[#C9A96E]/30">
              <div className="w-10 h-10 rounded-xl bg-[#092C25] text-[#C9A96E] flex items-center justify-center mx-auto mb-3">
                <BookOpen className="w-5 h-5" />
              </div>
              <h4 className="font-serif font-bold text-base text-[#092C25]">Handwritten Notes</h4>
              <p className="text-xs text-[#252525]/70 mt-1">Easy rapid revision</p>
            </div>
            <div className="text-center p-4 bg-[#F8F6F0] rounded-2xl border border-[#C9A96E]/30">
              <div className="w-10 h-10 rounded-xl bg-[#092C25] text-[#C9A96E] flex items-center justify-center mx-auto mb-3">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="font-serif font-bold text-base text-[#092C25]">Secure Delivery</h4>
              <p className="text-xs text-[#252525]/70 mt-1">Instant PDF unlock</p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={() => setCurrentView('ebooks')}
            className="px-8 py-3.5 rounded-xl bg-[#092C25] text-[#C9A96E] font-bold text-xs uppercase tracking-wider hover:bg-[#123D32] shadow-lg"
          >
            Explore Study Collection
          </button>
        </div>

      </div>
    </div>
  );
};
