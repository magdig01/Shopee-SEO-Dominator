
import React, { useState, useEffect } from 'react';
import { performSEOAnalysis } from './services/geminiService';
import { AnalysisHistory, SEOAnalysisResult } from './types';
import AnalysisCard from './components/AnalysisCard';

function App() {
  const [userTitle, setUserTitle] = useState('');
  const [userDescription, setUserDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [currentResult, setCurrentResult] = useState<SEOAnalysisResult | null>(null);
  const [history, setHistory] = useState<AnalysisHistory[]>([]);

  // Using v3 for description support
  useEffect(() => {
    const savedHistory = localStorage.getItem('shopee_seo_history_v3');
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error("Failed to load history", e);
      }
    }
  }, []);

  const saveToHistory = (res: SEOAnalysisResult) => {
    const newItem: AnalysisHistory = {
      id: Date.now().toString(),
      userTitle,
      userDescription,
      result: res,
      timestamp: Date.now(),
    };
    const updatedHistory = [newItem, ...history].slice(0, 10);
    setHistory(updatedHistory);
    localStorage.setItem('shopee_seo_history_v3', JSON.stringify(updatedHistory));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userTitle.trim()) {
      setError('Harap masukkan setidaknya judul produk Anda.');
      return;
    }

    setLoading(true);
    setLoadingStep('Mencari data produk terlaris di Shopee...');
    setError(null);
    
    const steps = [
      'Menganalisis kompetitor juara...',
      'Mengekstrak kata kunci bernilai tinggi...',
      'Menganalisis struktur deskripsi...',
      'Menyusun strategi Blue Ocean...',
      'Merekonstruksi judul & draf deskripsi...'
    ];
    
    let stepIdx = 0;
    const interval = setInterval(() => {
      if (stepIdx < steps.length) {
        setLoadingStep(steps[stepIdx]);
        stepIdx++;
      }
    }, 2500);

    try {
      const result = await performSEOAnalysis(userTitle, userDescription);
      setCurrentResult(result);
      saveToHistory(result);
    } catch (err: any) {
      setError(err.message || 'Terjadi kesalahan sistem.');
    } finally {
      clearInterval(interval);
      setLoading(false);
      setLoadingStep('');
    }
  };

  const loadFromHistory = (item: AnalysisHistory) => {
    setUserTitle(item.userTitle);
    setUserDescription(item.userDescription || '');
    setCurrentResult(item.result);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('shopee_seo_history_v3');
  };

  return (
    <div className="min-h-screen pb-20 bg-slate-50">
      {/* Header */}
      <header className="bg-orange-500 text-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-white p-2 rounded-lg shadow-sm">
              <svg className="w-8 h-8 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">Shopee SEO Dominator</h1>
              <p className="text-orange-100 text-xs">Full Title & Description Intelligence</p>
            </div>
          </div>
          <nav className="flex gap-4">
            <a href="#analyze" className="text-sm font-medium hover:text-orange-100 transition">Analisis</a>
            <a href="#history" className="text-sm font-medium hover:text-orange-100 transition">Riwayat</a>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 mt-8 max-w-4xl">
        <section id="analyze" className="mb-12">
          <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-200">
            <div className="mb-8 text-center">
              <h2 className="text-3xl font-black text-slate-900 mb-2">Dominasi Marketplace</h2>
              <p className="text-slate-500">Optimasi Judul & Deskripsi berdasarkan data Top Seller real-time.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    Judul Produk (Target Optimasi)
                  </label>
                  <input
                    type="text"
                    value={userTitle}
                    onChange={(e) => setUserTitle(e.target.value)}
                    placeholder="Contoh: Tas Selempang Wanita Kulit Sintetis Import Murah"
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-orange-100 focus:border-orange-500 transition font-medium text-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    Deskripsi Produk (Opsional - Untuk Analisis Perbaikan)
                  </label>
                  <textarea
                    value={userDescription}
                    onChange={(e) => setUserDescription(e.target.value)}
                    placeholder="Tempel deskripsi produk Anda saat ini untuk dianalisis kekurangannya..."
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-orange-100 focus:border-orange-500 transition h-48 resize-none text-sm text-slate-700"
                  />
                  <div className="mt-2 text-right">
                    <span className="text-[10px] text-slate-400">
                      AI akan menyarankan struktur & draf deskripsi yang lebih menjual.
                    </span>
                  </div>
                </div>
              </div>

              {error && (
                <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm border border-red-100 flex items-center gap-2 animate-pulse">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className={`w-full py-5 rounded-2xl font-black text-white transition-all transform active:scale-95 flex flex-col items-center justify-center gap-1 shadow-xl shadow-orange-200 ${
                  loading ? 'bg-orange-400 cursor-not-allowed' : 'bg-orange-500 hover:bg-orange-600'
                }`}
              >
                {loading ? (
                  <>
                    <div className="flex items-center gap-2">
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span className="text-lg">Proses Analisis Mendalam...</span>
                    </div>
                    <span className="text-xs font-medium text-orange-100 animate-pulse">{loadingStep}</span>
                  </>
                ) : (
                  <>
                    <span className="text-xl">Analisis & Optimasi Total</span>
                    <span className="text-[10px] font-normal uppercase tracking-widest text-orange-100">Live Shopee Top Seller Intelligence</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </section>

        {/* Results Area */}
        {currentResult && (
          <section className="mb-16">
            <div className="flex items-center gap-4 mb-8">
              <h2 className="text-2xl font-black text-slate-800">Strategi Dominasi Produk</h2>
              <div className="h-px flex-1 bg-slate-200"></div>
            </div>
            <AnalysisCard result={currentResult} />
          </section>
        )}

        {/* History Section */}
        {history.length > 0 && (
          <section id="history" className="max-w-2xl mx-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-slate-800">Pencarian Terakhir</h2>
              <button onClick={clearHistory} className="text-xs text-red-500 hover:underline">Hapus Semua</button>
            </div>
            <div className="grid grid-cols-1 gap-3">
              {history.map((item) => (
                <div
                  key={item.id}
                  onClick={() => loadFromHistory(item)}
                  className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 hover:border-orange-300 transition cursor-pointer flex justify-between items-center group"
                >
                  <div className="overflow-hidden flex-1">
                    <p className="text-sm font-semibold text-slate-700 truncate">{item.userTitle}</p>
                    <p className="text-[10px] text-slate-400 mt-1">
                      {new Date(item.timestamp).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 ml-4">
                    <span className="text-xs font-bold text-orange-600 bg-orange-50 px-2 py-1 rounded-lg border border-orange-100">
                      Judul: {item.result.optimizedTitle.score}
                    </span>
                    <svg className="w-5 h-5 text-slate-300 group-hover:text-orange-400 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Footer Info */}
      <footer className="mt-12 py-10 bg-white border-t border-slate-200">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center items-center gap-2 mb-4">
             <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
             </div>
             <span className="font-bold text-slate-800">Shopee SEO Dominator</span>
          </div>
          <p className="text-slate-500 text-sm max-w-md mx-auto leading-relaxed">
            Satu-satunya alat yang menganalisis judul dan deskripsi produk Anda secara bersamaan dengan data pasar terlaris.
          </p>
          <div className="mt-6 flex justify-center gap-6">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              Full Description SEO
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
              <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
              Conversion AI
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
