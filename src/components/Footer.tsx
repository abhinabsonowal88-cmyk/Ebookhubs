import React from 'react';
import { BookOpen, ShieldCheck, Mail, Phone, MessageSquare } from 'lucide-react';

interface FooterProps {
  setCurrentView: (view: string) => void;
  scrollToSection: (id: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentView, scrollToSection }) => {
  return (
    <footer className="bg-[#0A192F] text-[#F8F6F0] border-t border-[#D4AF37]/30 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#D4AF37]/20">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#D4AF37] flex items-center justify-center text-[#0A192F]">
                <BookOpen className="w-5 h-5 stroke-[2.5]" />
              </div>
              <div>
                <span className="text-2xl font-serif font-bold text-white tracking-tight">
                  Ebookhubs
                </span>
                <span className="block text-[10px] uppercase tracking-widest text-[#D4AF37] font-medium">
                  Premium Digital Bookstore
                </span>
              </div>
            </div>
            <p className="text-sm text-[#F8F6F0]/80 leading-relaxed pr-6">
              A trusted digital publishing brand providing high-quality handwritten notes, meticulously curated 1000+ MCQs, and comprehensive PDF study materials for competitive examinations across Assam.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <span className="inline-flex items-center gap-1.5 text-xs text-[#D4AF37] font-medium bg-[#132238] px-3 py-1 rounded-full border border-[#D4AF37]/30">
                <ShieldCheck className="w-4 h-4" /> Secure Razorpay Payments
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#D4AF37]">Quick Links</h4>
            <ul className="space-y-2.5 text-sm text-[#F8F6F0]/80">
              <li>
                <button onClick={() => scrollToSection('hero-section')} className="hover:text-[#D4AF37] transition-colors">Home</button>
              </li>
              <li>
                <button onClick={() => scrollToSection('ebooks-section')} className="hover:text-[#D4AF37] transition-colors">Study Collection</button>
              </li>
              <li>
                <button onClick={() => scrollToSection('samples-section')} className="hover:text-[#D4AF37] transition-colors">Sample Gallery</button>
              </li>
              <li>
                <button onClick={() => scrollToSection('about-section')} className="hover:text-[#D4AF37] transition-colors">About Us</button>
              </li>
              <li>
                <button onClick={() => scrollToSection('contact-section')} className="hover:text-[#D4AF37] transition-colors">Contact Support</button>
              </li>
            </ul>
          </div>

          {/* Legal Policies */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#D4AF37]">Policies</h4>
            <ul className="space-y-2.5 text-sm text-[#F8F6F0]/80">
              <li>
                <button onClick={() => setCurrentView('refund-policy')} className="hover:text-[#D4AF37] transition-colors">Refund Policy</button>
              </li>
              <li>
                <button onClick={() => setCurrentView('privacy-policy')} className="hover:text-[#D4AF37] transition-colors">Privacy Policy</button>
              </li>
              <li>
                <button onClick={() => setCurrentView('terms')} className="hover:text-[#D4AF37] transition-colors">Terms & Conditions</button>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#D4AF37]">Contact Us</h4>
            <ul className="space-y-3 text-sm text-[#F8F6F0]/80">
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>ebookhubs09@gmail.com</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>+91 92824 21766</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <a href="https://wa.me/919282421766" target="_blank" rel="noopener noreferrer" className="hover:text-[#D4AF37] underline underline-offset-2">WhatsApp Support</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#F8F6F0]/60">
          <p>© 2026 Ebookhubs. All rights reserved.</p>
          <p className="mt-2 sm:mt-0">Designed for Assam Competitive Examination Aspirants with Editorial Excellence.</p>
        </div>
      </div>
    </footer>
  );
};
