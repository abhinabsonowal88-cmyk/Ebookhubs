import React from 'react';
import { Product } from '../types';
import { BookOpen, CheckCircle, Download, Eye, ShoppingBag } from 'lucide-react';

interface ProductCollectionProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onBuyNow: (product: Product) => void;
  onPreviewSample: (product: Product) => void;
}

export const ProductCollection: React.FC<ProductCollectionProps> = ({
  products,
  onSelectProduct,
  onBuyNow,
  onPreviewSample
}) => {
  return (
    <section className="py-20 bg-[#F8F6F0] text-[#252525]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest text-[#123D32] font-bold bg-[#C9A96E]/20 px-3.5 py-1.5 rounded-full border border-[#C9A96E]/40">
            Expertly Crafted Study Materials
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#092C25]">
            The Study Collection
          </h2>
          <p className="text-base text-[#252525]/80 font-light">
            Choose your preferred language and start preparing with structured handwritten notes and comprehensive MCQs.
          </p>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
          {products.map((product) => (
            <div 
              key={product.id}
              className="bg-white rounded-2xl border border-[#C9A96E]/30 shadow-xl overflow-hidden flex flex-col justify-between hover:shadow-2xl transition-all group"
            >
              <div>
                {/* Image & Badge Header */}
                <div className="relative h-64 overflow-hidden bg-[#092C25]">
                  <img 
                    src={product.coverImage} 
                    alt={product.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#092C25] via-transparent to-transparent" />
                  
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#C9A96E] text-[#092C25] text-xs font-bold shadow-md">
                      1000+ MCQs
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#123D32] text-white text-xs font-semibold shadow-md">
                      Instant Download
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="text-xs uppercase tracking-widest text-[#C9A96E] font-bold">
                      {product.language === 'assamese' ? 'অসমীয়া মাধ্যম' : 'English Medium'}
                    </span>
                    <h3 
                      onClick={() => onSelectProduct(product)}
                      className="text-xl font-serif font-bold text-white cursor-pointer hover:text-[#C9A96E] transition-colors line-clamp-1"
                    >
                      {product.title}
                    </h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-5">
                  <p className="text-sm text-[#252525]/80 leading-relaxed line-clamp-3">
                    {product.assameseDescription}
                  </p>

                  {/* Exam Coverage Chips */}
                  <div>
                    <span className="block text-xs uppercase tracking-wider font-bold text-[#123D32] mb-2">Exams Covered:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {product.examsCovered.map((exam, i) => (
                        <span 
                          key={i}
                          className="px-2.5 py-1 rounded bg-[#F8F6F0] border border-[#C9A96E]/40 text-[#092C25] text-[11px] font-medium"
                        >
                          {exam}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Features Bullet List */}
                  <div className="space-y-2 pt-2 border-t border-[#252525]/10">
                    {product.features.slice(0, 3).map((feat, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-[#252525]/80">
                        <CheckCircle className="w-3.5 h-3.5 text-[#123D32] shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer Price & CTAs */}
              <div className="p-6 pt-0 bg-white">
                <div className="flex items-center justify-between mb-4 pt-4 border-t border-[#252525]/10">
                  <div>
                    <span className="text-xs text-[#252525]/60 block uppercase font-medium">Price</span>
                    <span className="text-2xl font-serif font-bold text-[#092C25]">₹{product.price}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-[#123D32] font-semibold bg-[#123D32]/10 px-2.5 py-1 rounded">
                      PDF Format • Secure
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => onPreviewSample(product)}
                    className="w-full py-3 rounded-xl border border-[#092C25] text-[#092C25] font-semibold text-xs tracking-wide uppercase hover:bg-[#092C25] hover:text-white transition-all flex items-center justify-center gap-1.5"
                  >
                    <Eye className="w-4 h-4" /> Preview Sample
                  </button>

                  <button
                    onClick={() => onBuyNow(product)}
                    className="w-full py-3 rounded-xl bg-[#C9A96E] text-[#092C25] font-bold text-xs tracking-wide uppercase hover:bg-[#d4b578] shadow-md transition-all flex items-center justify-center gap-1.5"
                  >
                    <ShoppingBag className="w-4 h-4" /> Buy Now
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
