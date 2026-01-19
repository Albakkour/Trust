
import React from 'react';
import { Shield, Search, Database, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { useApp } from '../context';

interface HomeProps {
  onSearchClick: () => void;
}

export const Home: React.FC<HomeProps> = ({ onSearchClick }) => {
  const { t } = useApp();

  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="relative w-full pt-20 pb-24 md:pt-32 md:pb-32">
        <div className="relative max-w-5xl mx-auto px-6 text-center z-10">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-secondary/10 dark:bg-secondary/20 border border-secondary/20 text-secondary text-xs font-black uppercase tracking-widest mb-10 animate-fade-in shadow-[0_0_20px_rgba(20,184,166,0.1)]">
            <Sparkles size={14} className="animate-pulse" />
            <span>{t('hero_badge')}</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-slate-900 dark:text-white mb-8 animate-slide-up leading-[0.95] md:leading-[0.9]">
            {t('hero_title_1')} <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-secondary">
              {t('hero_title_2')}
            </span>
          </h1>
          
          <p className="text-lg md:text-2xl text-slate-500 dark:text-slate-400 mb-12 max-w-3xl mx-auto animate-slide-up font-medium leading-relaxed" style={{animationDelay: '0.1s'}}>
            {t('hero_desc')}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{animationDelay: '0.2s'}}>
            <button 
              onClick={onSearchClick}
              className="group w-full sm:w-auto flex items-center justify-center gap-3 px-10 py-5 bg-slate-900 dark:bg-white text-white dark:text-slate-950 rounded-2xl text-lg font-black shadow-2xl hover:scale-105 active:scale-95 transition-all"
            >
              {t('hero_btn')}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="w-full sm:w-auto px-10 py-5 bg-white/40 dark:bg-white/5 border border-slate-200 dark:border-white/10 backdrop-blur-md rounded-2xl text-lg font-bold text-slate-700 dark:text-slate-300 hover:bg-white/60 dark:hover:bg-white/10 transition-all">
              Verify Business
            </button>
          </div>
        </div>
      </section>

      {/* Audit Process Section - Dark Themed as requested */}
      <section className="w-full bg-slate-950 py-24 mb-32 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/10 blur-[150px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/10 blur-[150px] rounded-full pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="mb-16">
            <h2 className="text-5xl md:text-6xl font-black text-white mb-6 tracking-tighter">
              {t('audit_title')}
            </h2>
            <p className="text-slate-400 text-lg md:text-xl max-w-3xl font-medium leading-relaxed">
              {t('audit_subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {[1, 2, 3, 4, 5].map((step) => (
              <div 
                key={step} 
                className="group relative bg-slate-900/50 backdrop-blur-xl border border-white/5 rounded-3xl p-8 hover:border-white/20 transition-all duration-500 hover:-translate-y-2 h-full flex flex-col"
              >
                <div className="flex justify-end mb-4">
                  <span className="text-7xl font-black text-secondary/20 group-hover:text-secondary/40 transition-colors duration-500 italic font-serif">
                    {step}
                  </span>
                </div>
                <h3 className="text-xl font-black text-white mb-4 tracking-tight">
                  {t(`audit_step${step}_title` as any)}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed font-medium">
                  {t(`audit_step${step}_desc` as any)}
                </p>
                <div className="mt-auto pt-6 opacity-0 group-hover:opacity-100 transition-opacity">
                   <div className="w-8 h-1 bg-secondary rounded-full"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="w-full max-w-7xl mx-auto px-6 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FeatureCard 
            icon={<Database className="text-primary w-6 h-6" />}
            title={t('feature_official_title')}
            desc={t('feature_official_desc')}
            delay="0.3s"
          />
          <FeatureCard 
            icon={<Shield className="text-secondary w-6 h-6" />}
            title={t('feature_trust_title')}
            desc={t('feature_trust_desc')}
            highlight
            delay="0.4s"
          />
          <FeatureCard 
            icon={<Search className="text-accent w-6 h-6" />}
            title={t('feature_search_title')}
            desc={t('feature_search_desc')}
            delay="0.5s"
          />
        </div>
      </section>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc, highlight = false, delay }: { icon: any, title: string, desc: string, highlight?: boolean, delay: string }) => (
  <div 
    className={`group p-10 rounded-[2.5rem] border transition-all duration-500 animate-slide-up hover:-translate-y-2
      ${highlight 
        ? 'bg-white/80 dark:bg-slate-900/80 border-secondary/20 shadow-2xl shadow-secondary/5' 
        : 'bg-white/40 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800/50 shadow-xl'
      } backdrop-blur-md`}
    style={{ animationDelay: delay }}
  >
    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 transition-transform group-hover:scale-110 group-hover:rotate-3 duration-500 ${highlight ? 'bg-secondary/10' : 'bg-slate-500/10'}`}>
      {icon}
    </div>
    <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-4 tracking-tight">{title}</h3>
    <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
      {desc}
    </p>
  </div>
);
