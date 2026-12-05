import React, { useState, useEffect } from 'react';
import { Product, SamplePage, Order, Testimonial, FAQ, Settings } from '../types';
import { ShieldCheck, Package, Image, ShoppingCart, BarChart3, Settings as SettingsIcon, Plus, Trash2, Edit, Check, X, AlertTriangle, DollarSign } from 'lucide-react';

interface AdminDashboardProps {
  userEmail: string;
  setCurrentView: (view: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ userEmail, setCurrentView }) => {
  const [activeTab, setActiveTab] = useState<'products' | 'samples' | 'orders' | 'analytics' | 'content'>('analytics');
  
  const [products, setProducts] = useState<Product[]>([]);
  const [samples, setSamples] = useState<SamplePage[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [settings, setSettings] = useState<Settings>({
    storeName: 'Ebookhubs',
    supportEmail: 'support@ebookhubs.in',
    supportWhatsApp: '+91 9876543210',
    announcement: 'Special Offer'
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // New Product State
  const [newTitle, setNewTitle] = useState('');
  const [newPrice, setNewPrice] = useState(299);
  const [newLanguage, setNewLanguage] = useState<'assamese' | 'english'>('assamese');
  const [newDesc, setNewDesc] = useState('');
  const [newCover, setNewCover] = useState('');

  const isAdmin = userEmail && userEmail.toLowerCase().trim() === 'abhinabsonowal88@gmail.com';

  useEffect(() => {
    if (!isAdmin) {
      setLoading(false);
      return;
    }

    Promise.all([
      fetch('/api/admin/products', { headers: { 'x-user-email': userEmail } }).then(r => r.json()),
      fetch('/api/admin/samples', { headers: { 'x-user-email': userEmail } }).then(r => r.json()),
      fetch('/api/admin/orders', { headers: { 'x-user-email': userEmail } }).then(r => r.json()),
      fetch('/api/testimonials').then(r => r.json()),
      fetch('/api/faqs').then(r => r.json()),
      fetch('/api/settings').then(r => r.json()),
    ])
    .then(([p, s, o, t, f, set]) => {
      setProducts(p);
      setSamples(s);
      setOrders(o);
      setTestimonials(t);
      setFaqs(f);
      setSettings(set);
      setLoading(false);
    })
    .catch(err => {
      setError(err.message || 'Failed to load admin data');
      setLoading(false);
    });
  }, [userEmail, isAdmin]);

  if (!isAdmin) {
    return (
      <div className="min-h-[70vh] bg-[#F8F6F0] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl p-8 text-center shadow-xl border border-red-200 space-y-4">
          <div className="w-16 h-16 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
            <AlertTriangle className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-serif font-bold text-[#0A192F]">Access Restricted</h2>
          <p className="text-sm text-[#252525]/80">
            Admin access is strictly restricted to authorized administrator accounts. Please sign in via the admin login portal.
          </p>
          <button
            onClick={() => setCurrentView('home')}
            className="px-6 py-3 rounded-xl bg-[#0A192F] text-white font-semibold text-xs uppercase tracking-wider"
          >
            Return to Homepage
          </button>
        </div>
      </div>
    );
  }

  if (loading) {
    return <div className="text-center py-20 text-[#0A192F]">Loading secure admin dashboard...</div>;
  }

  // Analytics Calculations
  const totalOrders = orders.length;
  const successfulOrders = orders.filter(o => o.status === 'success');
  const totalRevenue = successfulOrders.reduce((sum, o) => sum + (o.amount || 299), 0);
  const failedOrders = orders.filter(o => o.status === 'failed');

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/admin/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-user-email': userEmail
      },
      body: JSON.stringify({
        title: newTitle || 'New Study Material',
        slug: 'new-study-material-' + Math.random().toString(36).substring(6),
        language: newLanguage,
        description: newDesc || 'Comprehensive study material for Assam exams.',
        assameseDescription: newDesc || 'Comprehensive study material for Assam exams.',
        price: Number(newPrice),
        features: ['1000+ MCQs', 'Handwritten Notes', 'Instant Download'],
        examsCovered: ['ADRE', 'Assam Police', 'APSC'],
        coverImage: newCover || 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=800',
        pdfUrl: '/uploads/sample-assamese-gk.pdf'
      })
    });
    if (res.ok) {
      const created = await res.json();
      setProducts([...products, created]);
      setNewTitle('');
      setNewDesc('');
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    const res = await fetch(`/api/admin/products/${id}`, {
      method: 'DELETE',
      headers: { 'x-user-email': userEmail }
    });
    if (res.ok) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#252525]">
      
      {/* Top Admin Header */}
      <div className="bg-[#0A192F] text-white py-8 border-b border-[#D4AF37]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#D4AF37] text-[#0A192F] flex items-center justify-center font-bold">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-2xl font-serif font-bold text-white">Secure Admin Dashboard</h1>
              <p className="text-xs text-[#D4AF37]">Authorized Administrator Portal</p>
            </div>
          </div>
          <button
            onClick={() => setCurrentView('home')}
            className="px-5 py-2.5 rounded-xl bg-[#132238] border border-[#D4AF37]/40 text-[#D4AF37] font-semibold text-xs uppercase tracking-wider hover:bg-[#0A192F]"
          >
            Back to Storefront
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-[#D4AF37]/30 shadow-sm sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex overflow-x-auto gap-4 py-3">
          <button
            onClick={() => setActiveTab('analytics')}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all ${
              activeTab === 'analytics' ? 'bg-[#0A192F] text-[#D4AF37]' : 'text-[#252525]/70 hover:bg-[#F8F6F0]'
            }`}
          >
            <BarChart3 className="w-4 h-4" /> Analytics & Sales
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all ${
              activeTab === 'products' ? 'bg-[#0A192F] text-[#D4AF37]' : 'text-[#252525]/70 hover:bg-[#F8F6F0]'
            }`}
          >
            <Package className="w-4 h-4" /> Products ({products.length})
          </button>
          <button
            onClick={() => setActiveTab('samples')}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all ${
              activeTab === 'samples' ? 'bg-[#0A192F] text-[#D4AF37]' : 'text-[#252525]/70 hover:bg-[#F8F6F0]'
            }`}
          >
            <Image className="w-4 h-4" /> Sample Pages ({samples.length})
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all ${
              activeTab === 'orders' ? 'bg-[#0A192F] text-[#D4AF37]' : 'text-[#252525]/70 hover:bg-[#F8F6F0]'
            }`}
          >
            <ShoppingCart className="w-4 h-4" /> Orders ({orders.length})
          </button>
          <button
            onClick={() => setActiveTab('content')}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all ${
              activeTab === 'content' ? 'bg-[#0A192F] text-[#D4AF37]' : 'text-[#252525]/70 hover:bg-[#F8F6F0]'
            }`}
          >
            <SettingsIcon className="w-4 h-4" /> Content & FAQs
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* ANALYTICS TAB */}
        {activeTab === 'analytics' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-[#D4AF37]/30 shadow-md">
                <span className="text-xs uppercase tracking-wider text-[#252525]/60 font-bold">Total Revenue</span>
                <div className="text-3xl font-serif font-bold text-[#0A192F] mt-2">₹{totalRevenue}</div>
                <span className="text-xs text-emerald-600 font-medium mt-1 block">Live Razorpay Verified</span>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-[#D4AF37]/30 shadow-md">
                <span className="text-xs uppercase tracking-wider text-[#252525]/60 font-bold">Successful Orders</span>
                <div className="text-3xl font-serif font-bold text-[#0A192F] mt-2">{successfulOrders.length}</div>
                <span className="text-xs text-[#132238] font-medium mt-1 block">Unlocked & Delivered</span>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-[#D4AF37]/30 shadow-md">
                <span className="text-xs uppercase tracking-wider text-[#252525]/60 font-bold">Total Orders</span>
                <div className="text-3xl font-serif font-bold text-[#0A192F] mt-2">{totalOrders}</div>
                <span className="text-xs text-[#252525]/60 font-medium mt-1 block">All attempts</span>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-[#D4AF37]/30 shadow-md">
                <span className="text-xs uppercase tracking-wider text-[#252525]/60 font-bold">Failed / Pending</span>
                <div className="text-3xl font-serif font-bold text-red-600 mt-2">{failedOrders.length}</div>
                <span className="text-xs text-red-500 font-medium mt-1 block">Unlocks blocked</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-[#D4AF37]/30 shadow-md p-6">
              <h3 className="text-lg font-serif font-bold text-[#0A192F] mb-4">Best-Selling Ebooks</h3>
              <div className="space-y-4">
                {products.map(prod => {
                  const prodOrders = successfulOrders.filter(o => o.productId === prod.id);
                  const revenue = prodOrders.length * prod.price;
                  return (
                    <div key={prod.id} className="flex items-center justify-between p-4 bg-[#F8F6F0] rounded-xl border border-[#D4AF37]/20">
                      <div>
                        <h4 className="font-serif font-bold text-sm text-[#0A192F]">{prod.title}</h4>
                        <span className="text-xs text-[#252525]/70">₹{prod.price} per copy • {prod.language}</span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold text-[#0A192F]">{prodOrders.length} Sold</div>
                        <div className="text-xs text-[#D4AF37] font-semibold">₹{revenue} Revenue</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* PRODUCTS TAB */}
        {activeTab === 'products' && (
          <div className="space-y-8">
            {/* Add Product Form */}
            <div className="bg-white p-6 rounded-2xl border border-[#D4AF37]/30 shadow-md">
              <h3 className="text-lg font-serif font-bold text-[#0A192F] mb-4">Add New Study Material Ebook</h3>
              <form onSubmit={handleAddProduct} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-[#132238] mb-1">Product Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Advanced Assamese GK"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F8F6F0] border border-[#D4AF37]/40 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-[#132238] mb-1">Price (₹)</label>
                  <input
                    type="number"
                    required
                    value={newPrice}
                    onChange={(e) => setNewPrice(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-[#F8F6F0] border border-[#D4AF37]/40 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-[#132238] mb-1">Language</label>
                  <select
                    value={newLanguage}
                    onChange={(e) => setNewLanguage(e.target.value as any)}
                    className="w-full px-3 py-2 bg-[#F8F6F0] border border-[#D4AF37]/40 rounded-lg text-xs"
                  >
                    <option value="assamese">Assamese</option>
                    <option value="english">English</option>
                  </select>
                </div>
                <div className="flex items-end">
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-lg bg-[#0A192F] text-[#D4AF37] font-bold text-xs uppercase tracking-wider hover:bg-[#132238] shadow"
                  >
                    + Add Product
                  </button>
                </div>
              </form>
            </div>

            {/* Products List */}
            <div className="bg-white rounded-2xl border border-[#D4AF37]/30 shadow-md overflow-hidden">
              <div className="p-6 border-b border-[#D4AF37]/20">
                <h3 className="text-lg font-serif font-bold text-[#0A192F]">Existing Ebooks</h3>
              </div>
              <div className="divide-y divide-gray-100">
                {products.map(prod => (
                  <div key={prod.id} className="p-6 flex items-center justify-between gap-4 hover:bg-[#F8F6F0]/50">
                    <div className="flex items-center gap-4">
                      <img src={prod.coverImage} alt={prod.title} className="w-12 h-16 object-cover rounded-lg" />
                      <div>
                        <h4 className="font-serif font-bold text-sm text-[#0A192F]">{prod.title}</h4>
                        <span className="text-xs text-[#D4AF37] font-semibold">₹{prod.price} • {prod.language}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteProduct(prod.id)}
                      className="p-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition-colors"
                      title="Delete Product"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SAMPLES TAB */}
        {activeTab === 'samples' && (
          <div className="bg-white rounded-2xl border border-[#D4AF37]/30 shadow-md p-6 space-y-6">
            <h3 className="text-lg font-serif font-bold text-[#0A192F]">Sample Preview Gallery Management</h3>
            <p className="text-xs text-[#252525]/70">
              Admin can manage handwritten notes images and sample PDF pages displayed publicly in the preview gallery. Total uploaded samples: {samples.length}.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {samples.map(samp => (
                <div key={samp.id} className="bg-[#F8F6F0] rounded-xl p-4 border border-[#D4AF37]/30 space-y-3">
                  <img src={samp.imageUrl} alt={samp.title} className="w-full h-40 object-cover rounded-lg" />
                  <div className="text-xs font-semibold text-[#0A192F] truncate">{samp.title}</div>
                  <div className="text-[10px] text-[#D4AF37]">Language: {samp.language} • Page {samp.pageNumber}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ORDERS TAB */}
        {activeTab === 'orders' && (
          <div className="bg-white rounded-2xl border border-[#D4AF37]/30 shadow-md overflow-hidden">
            <div className="p-6 border-b border-[#D4AF37]/20">
              <h3 className="text-lg font-serif font-bold text-[#0A192F]">Customer Orders & Razorpay Transactions</h3>
            </div>
            {orders.length === 0 ? (
              <div className="p-12 text-center text-sm text-[#252525]/60">No orders recorded yet.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#0A192F] text-white">
                    <tr>
                      <th className="p-4">Order ID</th>
                      <th className="p-4">Customer</th>
                      <th className="p-4">Product</th>
                      <th className="p-4">Amount</th>
                      <th className="p-4">Status</th>
                      <th className="p-4">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {orders.map(order => (
                      <tr key={order.id} className="hover:bg-[#F8F6F0]/50">
                        <td className="p-4 font-mono text-[11px] text-[#132238]">{order.razorpayOrderId}</td>
                        <td className="p-4">
                          <div className="font-semibold text-[#0A192F]">{order.customerName}</div>
                          <div className="text-[10px] text-[#252525]/60">{order.customerEmail}</div>
                        </td>
                        <td className="p-4">{order.productTitle}</td>
                        <td className="p-4 font-bold text-[#0A192F]">₹{order.amount}</td>
                        <td className="p-4">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                            order.status === 'success' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                          }`}>
                            {order.status.toUpperCase()}
                          </span>
                        </td>
                        <td className="p-4 text-[#252525]/60">{new Date(order.createdAt).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* CONTENT TAB */}
        {activeTab === 'content' && (
          <div className="bg-white rounded-2xl border border-[#D4AF37]/30 shadow-md p-6 space-y-6">
            <h3 className="text-lg font-serif font-bold text-[#0A192F]">Testimonials & Settings Management</h3>
            <p className="text-xs text-[#252525]/70">
              Manage support contact details, announcements, and store settings.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 bg-[#F8F6F0] rounded-xl border border-[#D4AF37]/20 space-y-3">
                <h4 className="text-sm font-bold text-[#0A192F]">Support Email</h4>
                <input
                  type="email"
                  value={settings.supportEmail}
                  onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
                  className="w-full px-3 py-2 bg-white border border-[#D4AF37]/30 rounded-lg text-xs"
                />
              </div>
              <div className="p-4 bg-[#F8F6F0] rounded-xl border border-[#D4AF37]/20 space-y-3">
                <h4 className="text-sm font-bold text-[#0A192F]">Support WhatsApp</h4>
                <input
                  type="text"
                  value={settings.supportWhatsApp}
                  onChange={(e) => setSettings({ ...settings, supportWhatsApp: e.target.value })}
                  className="w-full px-3 py-2 bg-white border border-[#D4AF37]/30 rounded-lg text-xs"
                />
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
