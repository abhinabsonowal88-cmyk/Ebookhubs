import React, { useState, useEffect } from 'react';
import { Product } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { ExamsStrip } from './components/ExamsStrip';
import { ProductCollection } from './components/ProductCollection';
import { SampleGallery } from './components/SampleGallery';
import { WhyChoose } from './components/WhyChoose';
import { FaqSection } from './components/FaqSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CheckoutModal } from './components/CheckoutModal';
import { DownloadPage } from './components/DownloadPage';
import { AdminDashboard } from './components/AdminDashboard';
import { AboutUs } from './components/AboutUs';
import { ContactUs } from './components/ContactUs';
import { Policies } from './components/Policies';

export default function App() {
  const [currentView, setCurrentView] = useState<string>('home');
  const [products, setProducts] = useState<Product[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [checkoutProduct, setCheckoutProduct] = useState<Product | null>(null);
  const [userEmail, setUserEmail] = useState<string>('');
  const [downloadTokenFromUrl, setDownloadTokenFromUrl] = useState<string>('');

  useEffect(() => {
    const path = window.location.pathname;
    if (path.startsWith('/download/')) {
      const token = path.split('/')[2];
      setDownloadTokenFromUrl(token);
      setCurrentView('download');
    }

    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoadingProducts(false);
      })
      .catch(err => {
        console.error('Failed to load products', err);
        setLoadingProducts(false);
      });
  }, []);

  const scrollToSection = (id: string) => {
    setCurrentView('home');
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#F8F6F0] text-[#252525]">
      
      {/* Sticky Navigation */}
      <Navbar
        currentView={currentView}
        setCurrentView={setCurrentView}
        cartCount={checkoutProduct ? 1 : 0}
        onOpenCart={() => {
          if (products.length > 0) setCheckoutProduct(products[0]);
        }}
        userEmail={userEmail}
        setUserEmail={setUserEmail}
        products={products}
        onSelectProduct={(p) => setSelectedProduct(p)}
        scrollToSection={scrollToSection}
      />

      {/* Main View Router / Single-Page Unified Layout */}
      <main className="flex-1">
        {currentView === 'home' && (
          <div className="space-y-0">
            <div id="hero-section">
              <Hero
                setCurrentView={setCurrentView}
                onExploreClick={() => scrollToSection('ebooks-section')}
                onPreviewClick={() => scrollToSection('samples-section')}
              />
            </div>

            <ExamsStrip />

            <div id="ebooks-section" className="scroll-mt-20">
              {loadingProducts ? (
                <div className="text-center py-20 text-[#0A192F]">Loading study collection...</div>
              ) : (
                <ProductCollection
                  products={products}
                  onSelectProduct={(p) => setSelectedProduct(p)}
                  onBuyNow={(p) => setCheckoutProduct(p)}
                  onPreviewSample={() => scrollToSection('samples-section')}
                />
              )}
            </div>

            <WhyChoose />

            <div id="samples-section" className="scroll-mt-20">
              <SampleGallery
                products={products}
                onBuyNow={(p) => setCheckoutProduct(p)}
              />
            </div>

            <div id="about-section" className="scroll-mt-20">
              <AboutUs setCurrentView={(v) => scrollToSection(v === 'ebooks' ? 'ebooks-section' : 'hero-section')} />
            </div>

            <div id="contact-section" className="scroll-mt-20">
              <ContactUs />
            </div>

            <FaqSection />
          </div>
        )}

        {currentView === 'ebooks' && (
          <div className="py-12">
            <div className="text-center max-w-3xl mx-auto mb-12 px-4">
              <h1 className="text-4xl font-serif font-bold text-[#0A192F]">Complete Study Collection</h1>
              <p className="text-sm text-[#252525]/80 mt-2">Browse all available digital PDF ebooks and handwritten notes for Assam competitive exams.</p>
            </div>
            {loadingProducts ? (
              <div className="text-center py-20 text-[#0A192F]">Loading...</div>
            ) : (
              <ProductCollection
                products={products}
                onSelectProduct={(p) => setSelectedProduct(p)}
                onBuyNow={(p) => setCheckoutProduct(p)}
                onPreviewSample={(p) => scrollToSection('samples-section')}
              />
            )}
          </div>
        )}

        {currentView === 'samples' && (
          <SampleGallery
            products={products}
            onBuyNow={(p) => setCheckoutProduct(p)}
          />
        )}

        {currentView === 'about' && (
          <AboutUs setCurrentView={setCurrentView} />
        )}

        {currentView === 'contact' && (
          <ContactUs />
        )}

        {currentView === 'admin' && (
          <AdminDashboard userEmail={userEmail} setCurrentView={setCurrentView} />
        )}

        {currentView === 'download' && (
          <DownloadPage token={downloadTokenFromUrl} setCurrentView={setCurrentView} />
        )}

        {currentView === 'refund-policy' && (
          <Policies type="refund" />
        )}

        {currentView === 'privacy-policy' && (
          <Policies type="privacy" />
        )}

        {currentView === 'terms' && (
          <Policies type="terms" />
        )}
      </main>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onBuyNow={(p) => {
            setSelectedProduct(null);
            setCheckoutProduct(p);
          }}
          onPreviewSample={(p) => {
            setSelectedProduct(null);
            setCurrentView('samples');
          }}
        />
      )}

      {/* Checkout / Payment Modal */}
      {checkoutProduct && (
        <CheckoutModal
          product={checkoutProduct}
          onClose={() => setCheckoutProduct(null)}
          onPaymentSuccess={(token, title) => {
            // Success handler
          }}
        />
      )}

      {/* Footer */}
      <Footer setCurrentView={(v) => {
        if (v === 'home') scrollToSection('hero-section');
        else if (v === 'ebooks') scrollToSection('ebooks-section');
        else if (v === 'samples') scrollToSection('samples-section');
        else if (v === 'about') scrollToSection('about-section');
        else if (v === 'contact') scrollToSection('contact-section');
        else setCurrentView(v);
      }} scrollToSection={scrollToSection} />

    </div>
  );
}
