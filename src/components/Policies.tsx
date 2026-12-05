import React from 'react';

interface PolicyProps {
  type: 'refund' | 'privacy' | 'terms';
}

export const Policies: React.FC<PolicyProps> = ({ type }) => {
  return (
    <div className="bg-[#F8F6F0] text-[#252525] py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white rounded-3xl p-8 sm:p-12 border border-[#C9A96E]/30 shadow-xl space-y-6">
        
        {type === 'refund' && (
          <>
            <h1 className="text-3xl font-serif font-bold text-[#092C25]">Refund Policy</h1>
            <p className="text-xs text-[#252525]/60">Last updated: January 2026</p>
            <div className="space-y-4 text-sm text-[#252525]/80 font-light leading-relaxed">
              <p>
                Due to the digital nature of downloadable PDF ebooks, handwritten notes, and MCQ study materials provided by ebookhubs, all sales are strictly final and non-refundable once the secure download link has been unlocked or delivered.
              </p>
              <h3 className="font-serif font-bold text-base text-[#092C25] pt-4">Technical Issues & Corrupted Files</h3>
              <p>
                If you experience any technical corruption, incomplete download, or payment deduction without receiving your download link, our technical support team will resolve it immediately or resend a secure working link to your verified email address. Contact support@ebookhubs.in.
              </p>
            </div>
          </>
        )}

        {type === 'privacy' && (
          <>
            <h1 className="text-3xl font-serif font-bold text-[#092C25]">Privacy Policy</h1>
            <p className="text-xs text-[#252525]/60">Last updated: January 2026</p>
            <div className="space-y-4 text-sm text-[#252525]/80 font-light leading-relaxed">
              <p>
                At ebookhubs, accessible from ebookhubs.in, your privacy is of paramount importance. This Privacy Policy document outlines the types of information collected and recorded by ebookhubs and how we use it.
              </p>
              <h3 className="font-serif font-bold text-base text-[#092C25] pt-4">Information We Collect</h3>
              <p>
                We collect only the information necessary to process your digital orders and deliver secure PDF downloads, including your name, email address, and mobile number. Payment transactions are processed securely through Razorpay; we do not store credit card or banking credentials on our servers.
              </p>
            </div>
          </>
        )}

        {type === 'terms' && (
          <>
            <h1 className="text-3xl font-serif font-bold text-[#092C25]">Terms and Conditions</h1>
            <p className="text-xs text-[#252525]/60">Last updated: January 2026</p>
            <div className="space-y-4 text-sm text-[#252525]/80 font-light leading-relaxed">
              <p>
                Welcome to ebookhubs. By accessing our website and purchasing our digital study materials, you agree to comply with and be bound by the following terms and conditions.
              </p>
              <h3 className="font-serif font-bold text-base text-[#092C25] pt-4">Intellectual Property & Copyright</h3>
              <p>
                All PDF ebooks, handwritten notes, questions, and graphics published on ebookhubs are protected by copyright law. Purchased materials are for personal single-user study preparation only. Unauthorized redistribution, resale, uploading to public channels, or commercial duplication is strictly prohibited.
              </p>
            </div>
          </>
        )}

      </div>
    </div>
  );
};
