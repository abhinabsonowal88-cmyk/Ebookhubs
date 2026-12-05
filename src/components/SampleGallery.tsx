import React, { useState, useEffect } from 'react';
import { SamplePage, Product } from '../types';
import { Eye, ChevronLeft, ChevronRight, X, ZoomIn, ShoppingBag, Download } from 'lucide-react';

interface SampleGalleryProps {
  products: Product[];
  onBuyNow: (product: Product) => void;
}

export const SampleGallery: React.FC<SampleGalleryProps> = ({ products, onBuyNow }) => {
  const [activeTab, setActiveTab] = useState<'assamese' | 'english'>('assamese');
  const [samples, setSamples] = useState<SamplePage[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  useEffect(() => {
    fetch('/api/samples')
      .then(res => res.json())
      .then(data => {
        setSamples(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load samples', err);
        setLoading(false);
      });
  }, []);

  const filteredSamples = samples.filter(s => s.language === activeTab);
  const currentProduct = products.find(p => p.language === activeTab) || products[0];

  return (
    <section className="py-20 bg-[#092C25] text-[#F8F6F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="text-xs uppercase tracking-widest text-[#C9A96E] font-bold bg-[#123D32] px-3.5 py-1.5 rounded-full border border-[#C9A96E]/40">
            Authentic Sample Pages
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white">
            See the Quality Before You Buy
          </h2>
          <p className="text-base text-[#F8F6F0]/80 font-light">
            Explore real sample pages from our handwritten study materials and curated MCQs.
          </p>

          {/* Language Tabs */}
          <div className="flex justify-center pt-4">
            <div className="inline-flex p-1.5 bg-[#123D32] rounded-xl border border-[#C9A96E]/30">
              <button
                onClick={() => { setActiveTab('assamese'); setSelectedImageIndex(null); }}
                className={`px-6 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                  activeTab === 'assamese'
                    ? 'bg-[#C9A96E] text-[#092C25] shadow-lg'
                    : 'text-[#F8F6F0] hover:text-[#C9A96E]'
                }`}
              >
                Assamese GK Samples
              </button>
              <button
                onClick={() => { setActiveTab('english'); setSelectedImageIndex(null); }}
                className={`px-6 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                  activeTab === 'english'
                    ? 'bg-[#C9A96E] text-[#092C25] shadow-lg'
                    : 'text-[#F8F6F0] hover:text-[#C9A96E]'
                }`}
              >
                English GK Samples
              </button>
            </div>
          </div>
        </div>

        {/* Gallery Grid */}
        {loading ? (
          <div className="text-center py-12 text-[#C9A96E]">Loading sample preview gallery...</div>
        ) : filteredSamples.length === 0 ? (
          <div className="text-center py-12 text-[#F8F6F0]/60">No sample pages available for this selection.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredSamples.map((sample, idx) => (
              <div
                key={sample.id}
                onClick={() => setSelectedImageIndex(idx)}
                className="group relative bg-[#123D32] rounded-2xl border border-[#C9A96E]/30 overflow-hidden shadow-xl cursor-pointer hover:border-[#C9A96E] transition-all"
              >
                <div className="relative h-80 overflow-hidden bg-black/40">
                  <img
                    src={sample.imageUrl}
                    alt={sample.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Watermark Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
                    <span className="text-2xl font-serif font-bold text-white tracking-widest uppercase rotate-[-30deg] border-2 border-white px-4 py-2">
                      ebookhubs – Sample Preview
                    </span>
                  </div>

                  <div className="absolute top-3 left-3 bg-[#092C25]/90 px-3 py-1 rounded-full text-xs font-semibold text-[#C9A96E] border border-[#C9A96E]/30">
                    Page {sample.pageNumber}
                  </div>

                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-15 transition-opacity flex items-center justify-center">
                    <ZoomIn className="w-10 h-10 text-white drop-shadow-lg" />
                  </div>
                </div>

                <div className="p-4 bg-[#123D32]">
                  <h4 className="text-sm font-semibold text-white truncate">{sample.title}</h4>
                  <p className="text-xs text-[#C9A96E] mt-1">Click to zoom & inspect page</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* CTA below gallery */}
        {currentProduct && (
          <div className="mt-16 text-center bg-[#123D32] border border-[#C9A96E]/40 rounded-2xl p-8 max-w-3xl mx-auto shadow-2xl">
            <h3 className="text-2xl font-serif font-bold text-white mb-2">Ready to Start Your Preparation?</h3>
            <p className="text-sm text-[#F8F6F0]/80 mb-6">
              Get the complete {currentProduct.title} with 1000+ MCQs and handwritten notes instantly.
            </p>
            <button
              onClick={() => onBuyNow(currentProduct)}
              className="px-8 py-3.5 rounded-xl bg-[#C9A96E] text-[#092C25] font-bold text-xs uppercase tracking-wider hover:bg-[#d4b578] shadow-lg transition-all inline-flex items-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" /> Get the Complete Ebook (₹{currentProduct.price})
            </button>
          </div>
        )}

        {/* Zoom Modal */}
        {selectedImageIndex !== null && filteredSamples[selectedImageIndex] && (
          <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
            <div className="relative max-w-4xl w-full bg-[#123D32] border border-[#C9A96E]/40 rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
              
              {/* Modal Header */}
              <div className="flex items-center justify-between p-4 bg-[#092C25] border-b border-[#C9A96E]/30">
                <span className="text-xs uppercase font-bold text-[#C9A96E]">
                  Sample Preview ({selectedImageIndex + 1} of {filteredSamples.length})
                </span>
                <button
                  onClick={() => setSelectedImageIndex(null)}
                  className="p-1 rounded-full text-white hover:bg-[#123D32]"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Image View */}
              <div className="relative flex-1 overflow-auto p-4 flex items-center justify-center bg-black/60">
                <img
                  src={filteredSamples[selectedImageIndex].imageUrl}
                  alt={filteredSamples[selectedImageIndex].title}
                  className="max-h-[70vh] object-contain rounded-lg shadow-2xl"
                />
                
                {/* Watermark */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
                  <span className="text-4xl font-serif font-bold text-white tracking-widest uppercase rotate-[-30deg] border-4 border-white px-8 py-4">
                    ebookhubs – Sample Preview
                  </span>
                </div>

                {/* Navigation arrows */}
                {selectedImageIndex > 0 && (
                  <button
                    onClick={() => setSelectedImageIndex(selectedImageIndex - 1)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-[#092C25]/80 text-[#C9A96E] hover:bg-[#092C25] border border-[#C9A96E]/40 shadow-xl"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                )}

                {selectedImageIndex < filteredSamples.length - 1 && (
                  <button
                    onClick={() => setSelectedImageIndex(selectedImageIndex + 1)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-[#092C25]/80 text-[#C9A96E] hover:bg-[#092C25] border border-[#C9A96E]/40 shadow-xl"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                )}
              </div>

              {/* Modal Footer */}
              <div className="p-4 bg-[#092C25] border-t border-[#C9A96E]/30 flex items-center justify-between">
                <span className="text-sm font-semibold text-white">
                  {filteredSamples[selectedImageIndex].title}
                </span>
                {currentProduct && (
                  <button
                    onClick={() => {
                      setSelectedImageIndex(null);
                      onBuyNow(currentProduct);
                    }}
                    className="px-5 py-2 rounded-lg bg-[#C9A96E] text-[#092C25] font-bold text-xs uppercase tracking-wider hover:bg-[#d4b578]"
                  >
                    Buy Complete Ebook
                  </button>
                )}
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
