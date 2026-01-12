
import React from 'react';
import { SEOAnalysisResult } from '../types';

interface AnalysisCardProps {
  result: SEOAnalysisResult;
}

const AnalysisCard: React.FC<AnalysisCardProps> = ({ result }) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Optimized Title Hero */}
      <div className="bg-white rounded-2xl shadow-xl border border-orange-100 overflow-hidden">
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-6">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-white font-bold text-lg">Usulan Judul Utama (Optimasi SEO)</h3>
            <div className="bg-white/20 px-3 py-1 rounded-full text-white text-sm font-semibold">
              Skor Potensi: {result.optimizedTitle.score}/100
            </div>
          </div>
          <p className="text-white text-2xl font-bold leading-tight break-words">
            {result.optimizedTitle.text}
          </p>
        </div>
        <div className="p-6 bg-orange-50/50">
          <p className="text-orange-800 text-sm italic">
            <span className="font-bold">Strategi Judul:</span> {result.optimizedTitle.explanation}
          </p>
        </div>
      </div>

      {/* Description Optimization Section */}
      <div className="bg-white p-8 rounded-2xl shadow-md border border-slate-200">
        <h4 className="text-slate-900 font-bold mb-6 flex items-center gap-2 text-xl">
          <span className="w-2 h-8 bg-indigo-600 rounded-full"></span>
          Optimasi Deskripsi Produk
        </h4>
        
        <div className="mb-6">
          <h5 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-2">Analisis Deskripsi Saat Ini</h5>
          <p className="text-slate-600 text-sm leading-relaxed bg-indigo-50 p-4 rounded-xl border border-indigo-100">
            {result.descriptionOptimization.analysis}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div>
            <h5 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-3">Rekomendasi Perbaikan</h5>
            <ul className="space-y-2">
              {result.descriptionOptimization.recommendations.map((rec, i) => (
                <li key={i} className="flex gap-3 text-slate-600 text-sm items-start">
                  <span className="text-indigo-500 font-bold mt-0.5">✓</span>
                  {rec}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h5 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-3">Keywords Terintegrasi</h5>
            <div className="flex flex-wrap gap-2">
              {[...result.missedKeywords, ...result.blueOceanKeywords].slice(0, 10).map((kw, i) => (
                <span key={i} className="px-2 py-1 bg-slate-100 text-slate-600 rounded-md text-[10px] font-bold border border-slate-200">
                  {kw}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="relative">
          <h5 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-3">Draf Deskripsi Baru (High Conversion)</h5>
          <div className="bg-slate-900 text-slate-300 p-6 rounded-2xl font-mono text-xs leading-relaxed max-h-96 overflow-y-auto whitespace-pre-wrap border border-slate-800 shadow-inner">
            {result.descriptionOptimization.optimizedDraft}
          </div>
          <button 
            onClick={() => navigator.clipboard.writeText(result.descriptionOptimization.optimizedDraft)}
            className="absolute top-8 right-4 bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-lg text-[10px] font-bold transition flex items-center gap-2"
          >
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
            </svg>
            SALIN DRAF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Shortcomings */}
        <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200">
          <h4 className="text-slate-900 font-bold mb-4 flex items-center gap-2">
            <span className="w-2 h-6 bg-red-500 rounded-full"></span>
            Poin Kritikal (SEO Gap)
          </h4>
          <ul className="space-y-3">
            {result.shortcomings.map((item, i) => (
              <li key={i} className="flex gap-3 text-slate-600 text-sm">
                <span className="text-red-500 font-bold">•</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Missed Keywords */}
        <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200">
          <h4 className="text-slate-900 font-bold mb-4 flex items-center gap-2">
            <span className="w-2 h-6 bg-orange-500 rounded-full"></span>
            Winning Keywords Terdeteksi
          </h4>
          <div className="flex flex-wrap gap-2">
            {result.missedKeywords.map((kw, i) => (
              <span key={i} className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-medium border border-orange-200">
                {kw}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Blue Ocean */}
        <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200">
          <h4 className="text-slate-900 font-bold mb-4 flex items-center gap-2">
            <span className="w-2 h-6 bg-blue-500 rounded-full"></span>
            Blue Ocean Keywords
          </h4>
          <div className="flex flex-wrap gap-2">
            {result.blueOceanKeywords.map((kw, i) => (
              <span key={i} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium border border-blue-200">
                {kw}
              </span>
            ))}
          </div>
          <p className="mt-4 text-xs text-slate-400 italic">
            *Gunakan keywords ini untuk menjangkau traffic yang belum disentuh kompetitor.
          </p>
        </div>

        {/* Spam Keywords for Footer */}
        <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200">
          <h4 className="text-slate-900 font-bold mb-4 flex items-center gap-2">
            <span className="w-2 h-6 bg-slate-800 rounded-full"></span>
            SEO Tag Footer (Hidden Keywords)
          </h4>
          <div className="bg-slate-50 p-4 rounded-xl border border-dashed border-slate-300">
            <p className="text-slate-600 text-xs font-mono break-words leading-relaxed">
              {result.spamKeywordsTitle.text}
            </p>
          </div>
          <button 
            onClick={() => navigator.clipboard.writeText(result.spamKeywordsTitle.text)}
            className="mt-3 text-xs text-blue-600 hover:text-blue-800 font-medium"
          >
            Salin Tag
          </button>
        </div>
      </div>

      {/* Sources / Grounding */}
      {result.sources.length > 0 && (
        <div className="bg-slate-100 p-6 rounded-2xl border border-slate-200">
          <h4 className="text-slate-900 font-bold mb-4 text-sm uppercase tracking-wider">
            Referensi Data Shopee Terkini
          </h4>
          <div className="flex flex-col gap-2">
            {result.sources.map((src, i) => (
              <a 
                key={i} 
                href={src.uri} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-xs text-blue-600 hover:underline flex items-center gap-2"
              >
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                {src.title}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AnalysisCard;
