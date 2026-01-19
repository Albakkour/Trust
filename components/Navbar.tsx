import React from 'react';
import { ShieldCheck, Search, Lock, Sun, Moon, Globe } from 'lucide-react';
import { ViewState } from '../types';
import { useApp } from '../context';

interface NavbarProps {
  setView: (view: ViewState) => void;
  currentView: ViewState;
}

export const Navbar: React.FC<NavbarProps> = ({ setView, currentView }) => {
  const { theme, toggleTheme, lang, setLang, t } = useApp();

  const links: { name: string; id: ViewState }[] = [
    { name: 'nav_home', id: 'HOME' },
    { name: 'nav_search', id: 'SEARCH' },
    { name: 'nav_about', id: 'ABOUT' },
    { name: 'nav_contact', id: 'CONTACT' },
  ];

  return (
    <nav className="fixed top-0 w-full z-[100] bg-white/40 dark:bg-slate-950/40 backdrop-blur-xl border-b border-white/10 dark:border-slate-800/50 transition-all duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center cursor-pointer group" onClick={() => setView('HOME')}>
            <div className="flex-shrink-0 group-hover:rotate-[360deg] transition-transform duration-1000 ease-in-out">
              <ShieldCheck className="h-9 w-9 text-secondary drop-shadow-[0_0_8px_rgba(20,184,166,0.5)]" />
            </div>
            <div className="ml-3">
              <span className="text-2xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-500 dark:from-white dark:to-slate-400">
                TRUST
              </span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-1">
            {links.map((link) => (
              <button
                key={link.id}
                onClick={() => setView(link.id)}
                className={`relative px-4 py-2 text-sm font-bold tracking-tight transition-all duration-300 rounded-lg ${
                  currentView === link.id 
                  ? 'text-primary dark:text-white bg-white/50 dark:bg-white/10' 
                  : 'text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-white hover:bg-white/30 dark:hover:bg-white/5'
                }`}
              >
                {t(link.name)}
                {currentView === link.id && (
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary dark:bg-white rounded-full"></span>
                )}
              </button>
            ))}

            <div className="w-px h-6 bg-slate-300/30 dark:bg-slate-700/50 mx-4"></div>

            <button
              onClick={() => setView('ADMIN')}
              className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-all ${
                currentView === 'ADMIN' 
                ? 'text-accent bg-accent/10 border border-accent/20 shadow-lg shadow-accent/10' 
                : 'text-slate-500 dark:text-slate-400 hover:text-accent hover:bg-accent/5'
              }`}
            >
              <Lock size={14} />
              {t('nav_admin')}
            </button>

            <div className="flex items-center ml-4 space-x-2">
              <button 
                onClick={toggleTheme}
                className="p-2.5 rounded-xl bg-white/30 dark:bg-white/5 border border-white/20 dark:border-white/5 text-slate-600 dark:text-slate-300 hover:scale-110 transition-all"
              >
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </button>

              <button 
                onClick={() => setLang(lang === 'en' ? 'sv' : 'en')}
                className="px-3 py-2 rounded-xl bg-white/30 dark:bg-white/5 border border-white/20 dark:border-white/5 text-slate-600 dark:text-slate-300 font-bold text-xs hover:scale-105 transition-all flex items-center gap-2"
              >
                <Globe size={14} />
                {lang.toUpperCase()}
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};