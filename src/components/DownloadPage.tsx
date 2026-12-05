import React, { useState, useEffect } from 'react';
import { Download, CheckCircle, AlertCircle, ShieldCheck, ArrowLeft } from 'lucide-react';

interface DownloadPageProps {
  token: string;
  setCurrentView: (view: string) => void;
}

export const DownloadPage: React.FC<DownloadPageProps> = ({ token, setCurrentView }) => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!token) {
      setLoading(false);
      setError('No download token provided.');
      return;
    }

    fetch(`/api/downloads/verify/${token}`)
      .then(res => res.json())
      .then(result => {
        if (!result.success) throw new Error(result.error || 'Invalid download link');
        setData(result);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message || 'Verification failed');
        setLoading(false);
      });
  }, [token]);

  return (
    <div className="min-h-[80vh] bg-[#F8F6F0] py-16 px-4 flex items-center justify-center">
      <div className="max-w-xl w-full bg-white rounded-3xl border border-[#C9A96E]/30 shadow-2xl p-8 text-[#252525]">
        
        {loading ? (
          <div className="text-center py-12 space-y-4">
            <div className="w-12 h-12 rounded-full border-4 border-[#123D32] border-t-transparent animate-spin mx-auto" />
            <p className="text-sm font-semibold text-[#123D32]">Verifying purchase ownership & generating secure PDF link...</p>
          </div>
        ) : error ? (
          <div className="text-center py-8 space-y-6">
            <div className="w-16 h-16 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
              <AlertCircle className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-2xl font-serif font-bold text-[#092C25]">Access Denied</h3>
              <p className="text-sm text-red-600 mt-2">{error}</p>
            </div>
            <button
              onClick={() => setCurrentView('home')}
              className="px-6 py-3 rounded-xl bg-[#092C25] text-white font-semibold text-xs uppercase tracking-wider inline-flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" /> Return to Homepage
            </button>
          </div>
        ) : (
          <div className="text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle className="w-8 h-8" />
            </div>

            <div>
              <span className="text-xs uppercase tracking-widest text-[#123D32] font-bold bg-[#C9A96E]/20 px-3 py-1 rounded-full">
                Verified Purchase
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#092C25] mt-2">
                Download Your Ebook
              </h2>
              <p className="text-sm text-[#252525]/80 mt-1">
                Hello <strong className="text-[#092C25]">{data.customerName}</strong>, your purchase has been verified successfully.
              </p>
            </div>

            <div className="bg-[#F8F6F0] p-6 rounded-2xl border border-[#C9A96E]/30 space-y-4 text-left">
              <div className="text-xs text-[#252525]/70">Purchased Ebook:</div>
              <div className="text-base font-serif font-bold text-[#092C25]">{data.productTitle}</div>
              
              <a
                href={data.downloadUrl}
                download
                className="w-full py-4 rounded-xl bg-[#092C25] text-[#C9A96E] font-bold text-xs uppercase tracking-wider hover:bg-[#123D32] shadow-lg flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" /> Download PDF File Now
              </a>
            </div>

            <div className="flex items-center justify-center gap-2 text-xs text-[#252525]/60">
              <ShieldCheck className="w-4 h-4 text-[#123D32]" />
              <span>Secure encrypted download link verified by ebookhubs</span>
            </div>

            <div className="pt-4">
              <button
                onClick={() => setCurrentView('home')}
                className="text-xs text-[#123D32] font-semibold hover:underline"
              >
                Return to Store
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
