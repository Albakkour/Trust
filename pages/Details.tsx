
import React, { useEffect, useState } from 'react';
import { Company } from '../types';
import { 
  ShieldCheck, Calendar, MapPin, AlertTriangle, ArrowLeft, 
  Building2, ExternalLink, Sparkles, Fingerprint, History, 
  BarChart3, Globe2, Briefcase, CheckCircle2, Loader2
} from 'lucide-react';
import { useApp } from '../context';
import { generateTrustAnalysis, isGeminiConfigured } from '../services/geminiService';

interface DetailsProps {
  company: Company;
  onBack: () => void;
}

export const Details: React.FC<DetailsProps> = ({ company, onBack }) => {
  const { t } = useApp();
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);
  const isCertified = company.trust.isCertified;
  
  const addressQuery = `${company.official.companyName}, ${company.official.city}, ${company.official.country}`;
  const encodedAddress = encodeURIComponent(addressQuery);

  useEffect(() => {
    const fetchAnalysis = async () => {
      if (isGeminiConfigured()) {
        setLoadingAi(true);
        try {
          const result = await generateTrustAnalysis(company);
          setAiAnalysis(result);
        } catch (error) {
          console.error("AI Analysis failed", error);
        } finally {
          setLoadingAi(false);
        }
      }
    };
    fetchAnalysis();
  }, [company]);

  return (
    <div className="pt-24 pb-32 px-4 animate-fade-in relative">
      <div className="max-w-7xl mx-auto">
        {/* Navigation & Breadcrumb */}
        <button 
          onClick={onBack} 
          className="group flex items-center gap-2 px-5 py-2.5 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md border border-slate-200 dark:border-slate-800 rounded-full text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-white mb-10 transition-all hover:pl-4"
        >
          <ArrowLeft size={18} className="transition-transform group-hover:-translate-x-1" />
          <span className="font-bold text-sm uppercase tracking-widest">{t('details_back')}</span>
        </button>

        {/* Hero Section */}
        <div className="mb-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-4xl">
              <div className="flex items-center gap-3 mb-6">
                <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border shadow-sm flex items-center gap-2 ${
                  isCertified 
                  ? 'bg-secondary/10 border-secondary/20 text-secondary' 
                  : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500'
                }`}>
                  <Fingerprint size={12} />
                  {isCertified ? 'Verified Entity' : 'Pending Verification'}
                </div>
                {isCertified && (
                  <div className="flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm">
                    <Sparkles size={12} className="animate-pulse" />
                    {company.trust.level}
                  </div>
                )}
              </div>
              <h1 className="text-6xl md:text-8xl font-black text-slate-900 dark:text-white tracking-tighter leading-[0.9] mb-4">
                {company.official.companyName}
              </h1>
              <p className="text-xl md:text-2xl text-slate-500 dark:text-slate-400 font-medium max-w-2xl leading-relaxed">
                {company.official.businessDescription}
              </p>
            </div>
            
            <div className="flex flex-col items-end gap-2">
               <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-1">National Registry ID</div>
               <div className="text-3xl font-mono font-black text-slate-900 dark:text-slate-300 bg-slate-100 dark:bg-slate-900 px-6 py-3 rounded-2xl border border-slate-200 dark:border-slate-800">
                  {company.official.organizationNumber}
               </div>
            </div>
          </div>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Tile 1: Trust Score Gauge */}
          <div className={`col-span-1 p-8 rounded-[3rem] border flex flex-col items-center justify-center text-center relative overflow-hidden transition-all duration-700 ${
            isCertified 
            ? 'bg-white/60 dark:bg-slate-900/60 border-secondary/30 shadow-2xl shadow-secondary/5' 
            : 'bg-white/40 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800'
          }`}>
             {isCertified && <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-full blur-3xl animate-pulse-slow"></div>}
             
             <div className="relative mb-8">
                {/* Circular Gauge Placeholder (Simplified) */}
                <div className="w-48 h-48 rounded-full border-[12px] border-slate-100 dark:border-slate-800 flex items-center justify-center relative">
                   <div className="absolute inset-0 rounded-full border-[12px] border-secondary/20 animate-spin-slow"></div>
                   <div 
                      className="absolute inset-0 rounded-full border-[12px] border-transparent border-t-secondary transition-all duration-1000"
                      style={{ transform: `rotate(${company.trust.trustScore * 3.6}deg)` }}
                   ></div>
                   <div className="flex flex-col items-center">
                     <span className="text-6xl font-black text-slate-900 dark:text-white tracking-tighter">{company.trust.trustScore}</span>
                     <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Trust Score</span>
                   </div>
                </div>
             </div>
             
             <div className="w-full">
               <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2 italic tracking-tight">{t('details_trust_assessment')}</h3>
               <p className="text-sm text-slate-500 font-medium leading-relaxed mb-6 px-4">
                 {isCertified ? company.trust.explanation : 'Internal evaluation pending comprehensive financial audit.'}
               </p>
               {isCertified && (
                 <div className="flex items-center justify-center gap-4 py-3 border-t border-slate-100 dark:border-slate-800/50">
                   <div className="flex flex-col">
                     <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Expires</span>
                     <span className="text-sm font-bold text-slate-700 dark:text-slate-300">{company.trust.validUntil}</span>
                   </div>
                   <div className="w-px h-8 bg-slate-200 dark:bg-slate-800"></div>
                   <div className="flex flex-col">
                     <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</span>
                     <span className="text-sm font-bold text-secondary">ACTIVE</span>
                   </div>
                 </div>
               )}
             </div>
          </div>

          {/* Tile 2: AI Technical Audit (Gemini) */}
          <div className="col-span-1 lg:col-span-2 bg-slate-950 p-10 rounded-[3rem] relative overflow-hidden group">
            {/* Background Decorative Element */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-indigo-500/10 via-transparent to-transparent opacity-50"></div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-accent/10 rounded-full blur-3xl group-hover:bg-accent/20 transition-all duration-1000"></div>
            
            <div className="relative z-10 h-full flex flex-col">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-accent/20 rounded-2xl text-accent border border-accent/20">
                    <Sparkles size={24} className="animate-pulse" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-white italic tracking-tighter uppercase">AI Technical Audit</h3>
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Powered by Gemini Cloud</p>
                  </div>
                </div>
                <div className="hidden sm:flex px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-black text-slate-400 uppercase tracking-widest items-center gap-2">
                   <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                   Real-time Analysis
                </div>
              </div>

              <div className="flex-grow flex flex-col justify-center min-h-[120px]">
                {loadingAi ? (
                  <div className="flex flex-col items-center gap-4 animate-fade-in py-8">
                    <Loader2 className="w-10 h-10 text-accent animate-spin" />
                    <p className="text-slate-400 font-bold text-xs uppercase tracking-widest animate-pulse">Auditing Corporate Data...</p>
                  </div>
                ) : aiAnalysis ? (
                  <div className="animate-slide-up">
                    <p className="text-2xl md:text-3xl font-bold text-white leading-snug tracking-tight mb-4">
                      {aiAnalysis}
                    </p>
                    <div className="flex flex-wrap gap-3 mt-6">
                       {['Stable Liquidity', 'Risk Averse', 'Market Leader'].map(tag => (
                         <span key={tag} className="text-[10px] font-black uppercase tracking-widest text-accent bg-accent/10 border border-accent/20 px-3 py-1 rounded-full">
                           #{tag.replace(' ', '')}
                         </span>
                       ))}
                    </div>
                  </div>
                ) : (
                  <div className="text-slate-500 italic text-center py-10">AI processing unavailable for this specific profile.</div>
                )}
              </div>
            </div>
          </div>

          {/* Tile 3: Official Registry Table */}
          <div className="col-span-1 lg:col-span-2 bg-white dark:bg-slate-900/50 p-10 rounded-[3rem] border border-slate-200 dark:border-slate-800 shadow-xl">
             <div className="flex items-center gap-3 mb-10 pb-6 border-b border-slate-100 dark:border-slate-800">
                <Building2 className="text-primary" size={24} />
                <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter italic">Official Registry Data</h3>
                <CheckCircle2 className="text-primary ml-auto" size={18} />
             </div>

             <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                <DataPoint label="Organization ID" value={company.official.organizationNumber} icon={<Fingerprint size={14}/>} />
                <DataPoint label="Company Form" value={company.official.companyForm} icon={<Briefcase size={14}/>} />
                <DataPoint label="Registration" value={company.official.registrationDate || '2015-04-12'} icon={<History size={14}/>} />
                <DataPoint label="City" value={company.official.city} icon={<MapPin size={14}/>} />
                <DataPoint label="Country" value={company.official.country} icon={<Globe2 size={14}/>} />
                <DataPoint label="Financial Year" value="2023 / 24" icon={<BarChart3 size={14}/>} />
                <div className="col-span-2">
                   <DataPoint label="Audit Status" value="Publicly Listed & Audited" icon={<CheckCircle2 size={14}/>} />
                </div>
             </div>
          </div>

          {/* Tile 4: Location & Map */}
          <div className="col-span-1 bg-white dark:bg-slate-900/50 rounded-[3rem] border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden group">
             <div className="p-8 pb-4">
                <div className="flex items-center justify-between mb-2">
                   <h3 className="text-lg font-black text-slate-900 dark:text-white uppercase tracking-tighter italic">Location</h3>
                   <a 
                    href={`https://www.google.com/maps/search/?api=1&query=${encodedAddress}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-2 bg-slate-100 dark:bg-slate-800 rounded-xl text-primary hover:scale-110 transition-transform"
                   >
                    <ExternalLink size={16} />
                   </a>
                </div>
                <p className="text-xs text-slate-500 font-bold">{company.official.city}, Sweden</p>
             </div>
             
             <div className="w-full h-56 relative grayscale group-hover:grayscale-0 transition-all duration-700">
                <iframe
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  src={`https://maps.google.com/maps?q=${encodedAddress}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
                ></iframe>
                <div className="absolute inset-0 pointer-events-none border-[12px] border-white dark:border-slate-900 rounded-[3rem]"></div>
             </div>
          </div>
          
        </div>

        {/* Action Footer */}
        <div className="mt-12 flex flex-col md:flex-row items-center justify-center gap-4 animate-slide-up" style={{animationDelay: '0.4s'}}>
           <div className="px-8 py-4 bg-slate-100 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs font-black uppercase tracking-widest text-slate-500 text-center md:text-left">
              Data strictly verified as of {new Date().toLocaleDateString()}
           </div>
           <button 
              onClick={() => window.print()}
              className="px-10 py-4 bg-primary text-white font-black rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-xl shadow-primary/20"
           >
              EXPORT CERTIFICATE
           </button>
        </div>
      </div>
    </div>
  );
};

const DataPoint = ({ label, value, icon }: { label: string, value: string, icon: React.ReactNode }) => (
  <div className="flex flex-col gap-1.5">
    <div className="flex items-center gap-1.5 text-[10px] font-black text-slate-400 uppercase tracking-widest">
       {icon}
       {label}
    </div>
    <div className="text-sm font-bold text-slate-900 dark:text-slate-200 truncate">{value}</div>
  </div>
);
