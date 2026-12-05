import React from 'react';
import { Product } from '../types';
import { X, CheckCircle, ShoppingBag, Eye, ShieldCheck, Download, Award } from 'lucide-react';

interface ProductDetailModalProps {
  product: Product;
  onClose: () => void;
  onBuyNow: (product: Product) => void;
  onPreviewSample: (product: Product) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onBuyNow,
  onPreviewSample
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="relative max-w-4xl w-full bg-[#123D32] border border-[#C9A96E]/40 rounded-3xl overflow-hidden shadow-2xl my-8 text-[#F8F6F0]">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-10 p-2.5 rounded-full bg-[#092C25] text-[#C9A96E] hover:bg-black/60 transition-colors border border-[#C9A96E]/40 shadow-lg"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
          
          {/* Left Cover Image */}
          <div className="lg:col-span-5 bg-[#092C25] p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#C9A96E]/20">
            <div className="space-y-4">
              <span className="px-3 py-1 rounded-full bg-[#C9A96E] text-[#092C25] text-xs font-bold inline-block">
                {product.language === 'assamese' ? 'অসমীয়া মাধ্যম' : 'English Medium'}
              </span>
              <div className="rounded-2xl overflow-hidden border border-[#C9A96E]/40 shadow-2xl">
                <img 
                  src={product.coverImage} 
                  alt={product.title} 
                  className="w-full h-80 object-cover"
                />
              </div>
            </div>

            <div className="pt-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-wider text-[#C9A96E]">Price</span>
                <span className="text-3xl font-serif font-bold text-white">₹{product.price}</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => { onClose(); onPreviewSample(product); }}
                  className="py-3 rounded-xl border border-[#C9A96E] text-[#C9A96E] font-semibold text-xs tracking-wide uppercase hover:bg-[#C9A96E] hover:text-[#092C25] transition-all flex items-center justify-center gap-1.5"
                >
                  <Eye className="w-4 h-4" /> Preview
                </button>
                <button
                  onClick={() => { onClose(); onBuyNow(product); }}
                  className="py-3 rounded-xl bg-[#C9A96E] text-[#092C25] font-bold text-xs tracking-wide uppercase hover:bg-[#d4b578] shadow-lg transition-all flex items-center justify-center gap-1.5"
                >
                  <ShoppingBag className="w-4 h-4" /> Buy Now
                </button>
              </div>
            </div>
          </div>

          {/* Right Details */}
          <div className="lg:col-span-7 p-8 space-y-6">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#C9A96E] font-semibold uppercase tracking-wider mb-2">
                <Award className="w-4 h-4" /> 1000+ Curated MCQs & Handwritten Notes
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-4">
                {product.title}
              </h2>
              <p className="text-sm text-[#F8F6F0]/90 leading-relaxed font-light">
                {product.assameseDescription}
              </p>
            </div>

            {/* Exams Covered */}
            <div>
              <h4 className="text-xs uppercase font-bold tracking-wider text-[#C9A96E] mb-2">Examinations Covered</h4>
              <div className="flex flex-wrap gap-2">
                {product.examsCovered.map((exam, i) => (
                  <span key={i} className="px-3 py-1 rounded-lg bg-[#092C25] border border-[#C9A96E]/40 text-white text-xs font-medium">
                    {exam}
                  </span>
                ))}
              </div>
            </div>

            {/* Key Features */}
            <div>
              <h4 className="text-xs uppercase font-bold tracking-wider text-[#C9A96E] mb-3">What's Included in PDF</h4>
              <div className="space-y-2.5">
                {product.features.map((feat, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-xs text-[#F8F6F0]/90">
                    <CheckCircle className="w-4 h-4 text-[#C9A96E] shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Trust badge */}
            <div className="p-4 rounded-xl bg-[#092C25] border border-[#C9A96E]/30 flex items-center gap-3">
              <ShieldCheck className="w-8 h-8 text-[#C9A96E] shrink-0" />
              <div>
                <h5 className="text-xs font-bold text-white uppercase">Instant Secure Delivery</h5>
                <p className="text-[11px] text-[#F8F6F0]/70">Receive high-resolution PDF instantly upon verified Razorpay payment.</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
