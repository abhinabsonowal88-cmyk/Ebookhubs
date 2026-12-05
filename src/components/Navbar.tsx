import React, { useState } from 'react';
import { BookOpen, ShoppingBag, Menu, X, ShieldCheck, User, Search, Lock } from 'lucide-react';
import { Product } from '../types';

interface NavbarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  userEmail: string;
  setUserEmail: (email: string) => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
  scrollToSection: (id: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  setCurrentView,
  cartCount,
  onOpenCart,
  userEmail,
  setUserEmail,
  products,
  onSelectProduct,
  scrollToSection
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [adminLoginOpen, setAdminLoginOpen] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Product[]>([]);

  const handleSearch = (q: string) => {
    setSearchQuery(q);
    if (!q.trim()) {
      setSearchResults([]);
      return;
    }
    const filtered = products.filter(p => 
      p.title.toLowerCase().includes(q.toLowerCase()) ||
      p.description.toLowerCase().includes(q.toLowerCase()) ||
      p.examsCovered.some(e => e.toLowerCase().includes(q.toLowerCase()))
    );
    setSearchResults(filtered);
  };

  const handleAdminLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = emailInput.toLowerCase().trim();
    if (cleanEmail === 'abhinabsonowal88@gmail.com' && passwordInput === '@Axomamar54321') {
      setLoginError('');
      setUserEmail(cleanEmail);
      setAdminLoginOpen(false);
      setEmailInput('');
      setPasswordInput('');
      setCurrentView('admin');
    } else {
      setLoginError('Invalid administrator email or password.');
    }
  };

  const isAdmin = userEmail.toLowerCase().trim() === 'abhinabsonowal88@gmail.com';

  return (
    <header className="sticky top-0 z-50 bg-[#0A192F]/95 backdrop-blur-md text-[#F8F6F0] border-b border-[#D4AF37]/30 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Compact Logo & Spelling */}
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => scrollToSection('hero-section')}
          >
            <div className="w-8 h-8 rounded-md bg-gradient-to-br from-[#D4AF37] to-[#AA7C11] flex items-center justify-center text-[#0A192F] shadow group-hover:scale-105 transition-transform">
              <BookOpen className="w-4 h-4 stroke-[2.5]" />
            </div>
            <div>
              <span className="text-lg font-serif font-bold tracking-tight text-[#FFFFFF]">
                Ebookhubs
              </span>
            </div>
          </div>

          {/* Desktop Navigation - Admin included in same bar */}
          <nav className="hidden md:flex items-center gap-6 font-medium text-sm">
            <button 
              onClick={() => scrollToSection('hero-section')}
              className={`hover:text-[#D4AF37] transition-colors ${currentView === 'home' ? 'text-[#D4AF37] font-semibold' : 'text-[#F8F6F0]/90'}`}
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('ebooks-section')}
              className="hover:text-[#D4AF37] transition-colors text-[#F8F6F0]/90"
            >
              Ebooks
            </button>
            <button 
              onClick={() => scrollToSection('samples-section')}
              className="hover:text-[#D4AF37] transition-colors text-[#F8F6F0]/90"
            >
              Samples
            </button>
            <button 
              onClick={() => scrollToSection('about-section')}
              className="hover:text-[#D4AF37] transition-colors text-[#F8F6F0]/90"
            >
              About Us
            </button>
            <button 
              onClick={() => scrollToSection('contact-section')}
              className="hover:text-[#D4AF37] transition-colors text-[#F8F6F0]/90"
            >
              Contact
            </button>
            <button 
              onClick={() => {
                if (isAdmin) setCurrentView('admin');
                else {
                  setLoginError('');
                  setEmailInput('');
                  setPasswordInput('');
                  setAdminLoginOpen(true);
                }
              }}
              className={`hover:text-[#D4AF37] transition-colors flex items-center gap-1 ${isAdmin ? 'text-[#D4AF37] font-semibold' : 'text-[#F8F6F0]/90'}`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
              Admin
            </button>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            
            {/* Quick Search Input */}
            <div className="relative hidden lg:block w-40">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-3.5 w-3.5 text-[#D4AF37]" />
              </div>
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="w-full pl-8 pr-3 py-1 bg-[#132238] border border-[#D4AF37]/35 rounded-full text-xs text-[#FFFFFF] placeholder-[#F8F6F0]/60 focus:outline-none focus:border-[#D4AF37]"
              />
              {searchResults.length > 0 && (
                <div className="absolute right-0 mt-2 w-72 bg-[#132238] border border-[#D4AF37]/40 rounded-lg shadow-2xl py-2 z-50">
                  {searchResults.map(prod => (
                    <div 
                      key={prod.id}
                      onClick={() => {
                        onSelectProduct(prod);
                        setSearchQuery('');
                        setSearchResults([]);
                      }}
                      className="px-4 py-2 hover:bg-[#0A192F] cursor-pointer text-xs text-[#F8F6F0]"
                    >
                      <div className="font-semibold text-[#D4AF37] truncate">{prod.title}</div>
                      <div className="text-[10px] text-[#F8F6F0]/70">₹{prod.price} • {prod.language}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative p-2 rounded-full bg-[#D4AF37] text-[#0A192F] hover:bg-[#e6c158] transition-all shadow-md flex items-center justify-center"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="w-4 h-4" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center ring-2 ring-[#0A192F]">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-[#F8F6F0] hover:bg-[#132238]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#132238] border-b border-[#D4AF37]/30 px-4 pt-3 pb-6 space-y-3">
          <button 
            onClick={() => { scrollToSection('hero-section'); setMobileMenuOpen(false); }}
            className="block w-full text-left py-2 px-3 rounded hover:bg-[#0A192F] text-sm font-medium"
          >
            Home
          </button>
          <button 
            onClick={() => { scrollToSection('ebooks-section'); setMobileMenuOpen(false); }}
            className="block w-full text-left py-2 px-3 rounded hover:bg-[#0A192F] text-sm font-medium"
          >
            Ebooks
          </button>
          <button 
            onClick={() => { scrollToSection('samples-section'); setMobileMenuOpen(false); }}
            className="block w-full text-left py-2 px-3 rounded hover:bg-[#0A192F] text-sm font-medium"
          >
            Samples
          </button>
          <button 
            onClick={() => { scrollToSection('about-section'); setMobileMenuOpen(false); }}
            className="block w-full text-left py-2 px-3 rounded hover:bg-[#0A192F] text-sm font-medium"
          >
            About Us
          </button>
          <button 
            onClick={() => { scrollToSection('contact-section'); setMobileMenuOpen(false); }}
            className="block w-full text-left py-2 px-3 rounded hover:bg-[#0A192F] text-sm font-medium"
          >
            Contact
          </button>
          <button 
            onClick={() => {
              setMobileMenuOpen(false);
              if (isAdmin) setCurrentView('admin');
              else {
                setLoginError('');
                setEmailInput('');
                setPasswordInput('');
                setAdminLoginOpen(true);
              }
            }}
            className="flex items-center gap-2 w-full py-2 px-3 rounded bg-[#D4AF37]/20 text-[#D4AF37] text-sm font-semibold"
          >
            <ShieldCheck className="w-4 h-4" />
            {isAdmin ? 'Admin Dashboard' : 'Admin Login'}
          </button>
        </div>
      )}

      {/* Admin Login Modal with Email and Password */}
      {adminLoginOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#132238] border border-[#D4AF37]/40 rounded-2xl max-w-md w-full p-6 text-[#F8F6F0] shadow-2xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-serif font-bold text-[#D4AF37]">Admin Login</h3>
              <button onClick={() => setAdminLoginOpen(false)} className="text-[#F8F6F0]/70 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-[#F8F6F0]/80 mb-6">
              Enter authorized administrator credentials to access the secure store management dashboard.
            </p>

            {loginError && (
              <div className="mb-4 p-3 rounded-xl bg-red-950/85 border border-red-500/50 text-xs text-red-200">
                {loginError}
              </div>
            )}

            <form onSubmit={handleAdminLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#D4AF37] mb-1">Admin Email</label>
                <input
                  type="email"
                  required
                  placeholder="Enter admin email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#0A192F] border border-[#D4AF37]/40 rounded-lg text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#D4AF37] mb-1">Password</label>
                <input
                  type="password"
                  required
                  placeholder="Enter admin password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#0A192F] border border-[#D4AF37]/40 rounded-lg text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setAdminLoginOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-[#F8F6F0]/80 hover:bg-[#0A192F] rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider bg-[#D4AF37] text-[#0A192F] rounded-lg hover:bg-[#e6c158] shadow"
                >
                  Login as Admin
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </header>
  );
};
