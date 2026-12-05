import React, { useState } from 'react';
import { Mail, Phone, MessageSquare, CheckCircle } from 'lucide-react';

export const ContactUs: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-[80vh] bg-[#F8F6F0] text-[#252525] py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="text-center space-y-4">
          <span className="text-xs uppercase tracking-widest text-[#132238] font-bold bg-[#D4AF37]/20 px-3.5 py-1.5 rounded-full border border-[#D4AF37]/40">
            Get in Touch
          </span>
          <h1 className="text-4xl font-serif font-bold text-[#0A192F]">
            Customer Support & Assistance
          </h1>
          <p className="text-base text-[#252525]/80 font-light max-w-xl mx-auto">
            Have questions about our study materials, downloads, or exam syllabi? Our support team is here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-2xl border border-[#D4AF37]/30 shadow-md text-center space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#0A192F] text-[#D4AF37] flex items-center justify-center mx-auto">
              <Mail className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-base text-[#0A192F]">Email Support</h3>
            <p className="text-xs text-[#252525]/70">ebookhubs09@gmail.com</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#D4AF37]/30 shadow-md text-center space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#0A192F] text-[#D4AF37] flex items-center justify-center mx-auto">
              <Phone className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-base text-[#0A192F]">Helpline</h3>
            <p className="text-xs text-[#252525]/70">+91 92824 21766</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#D4AF37]/30 shadow-md text-center space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#0A192F] text-[#D4AF37] flex items-center justify-center mx-auto">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-base text-[#0A192F]">WhatsApp Chat</h3>
            <a href="https://wa.me/919282421766" target="_blank" rel="noopener noreferrer" className="text-xs text-[#132238] underline font-semibold block">Chat with Support</a>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#D4AF37]/30 shadow-xl max-w-2xl mx-auto">
          {submitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-[#0A192F]">Message Received!</h3>
              <p className="text-sm text-[#252525]/80">
                Thank you for contacting Ebookhubs. Our support team will get back to you shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="text-xl font-serif font-bold text-[#0A192F] mb-4">Send Us a Message</h3>
              <div>
                <label className="block text-xs font-semibold uppercase text-[#132238] mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3 bg-[#F8F6F0] border border-[#D4AF37]/30 rounded-xl text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-[#132238] mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. student@gmail.com"
                  className="w-full px-4 py-3 bg-[#F8F6F0] border border-[#D4AF37]/30 rounded-xl text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-[#132238] mb-1">Message</label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we assist you with your exam preparation?"
                  className="w-full px-4 py-3 bg-[#F8F6F0] border border-[#D4AF37]/30 rounded-xl text-sm"
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-[#0A192F] text-[#D4AF37] font-bold text-xs uppercase tracking-wider hover:bg-[#132238] shadow-lg"
              >
                Send Support Message
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};
