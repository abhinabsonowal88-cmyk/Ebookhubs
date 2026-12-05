import React from 'react';
import { Award, Shield } from 'lucide-react';

export const ExamsStrip: React.FC = () => {
  const exams = [
    'ADRE (Grades III & IV)',
    'Assam Police Constable (AB/UB)',
    'Assam Police Sub-Inspector (SI)',
    'APSC Prelims & Mains'
  ];

  return (
    <div className="bg-[#123D32] border-y border-[#C9A96E]/30 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#092C25] border border-[#C9A96E]/50 flex items-center justify-center text-[#C9A96E]">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-serif font-bold uppercase tracking-wider text-[#C9A96E]">
                Exams Covered
              </h3>
              <p className="text-xs text-[#F8F6F0]/80">
                Targeted preparation for premier Assam competitive examinations
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {exams.map((exam, idx) => (
              <div 
                key={idx}
                className="px-4 py-2 rounded-full bg-[#092C25] border border-[#C9A96E]/40 text-[#F8F6F0] text-xs font-semibold tracking-wide shadow-md flex items-center gap-2 hover:border-[#C9A96E] transition-all"
              >
                <Award className="w-3.5 h-3.5 text-[#C9A96E]" />
                <span>{exam}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
