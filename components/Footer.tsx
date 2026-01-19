
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-900 py-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-slate-900 dark:text-white text-lg font-black tracking-tighter mb-4 uppercase">TRUST</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed font-medium">
              The premier independent verification layer for Swedish business. We provide transparency and trust assessments on top of official records.
            </p>
          </div>
          <div>
            <h3 className="text-slate-900 dark:text-white text-lg font-semibold mb-4">Official Data</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed font-medium">
              Company details (Name, ID, City) are sourced from public records and are strictly separated from our certification data.
            </p>
          </div>
          <div>
            <h3 className="text-slate-900 dark:text-white text-lg font-semibold mb-4">Contact</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm font-medium mb-1 hover:text-primary transition-colors">
              <a href="mailto:Mohamedbkoor@hotmail.com">Mohamedbkoor@hotmail.com</a>
            </p>
            <p className="text-slate-600 dark:text-slate-400 text-sm font-medium mb-1 hover:text-primary transition-colors">
              <a href="tel:0728409630">072-840 96 30</a>
            </p>
            <p className="text-slate-600 dark:text-slate-400 text-sm font-medium">Bruksgatan 1, 291 59 Kristianstad</p>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-900 text-center text-slate-500 dark:text-slate-600 text-[10px] font-black uppercase tracking-widest">
          &copy; {new Date().getFullYear()} TRUST Certification AB. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
