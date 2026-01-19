import React from 'react';
import { useApp } from '../context';
import { Shield, Users, Globe2 } from 'lucide-react';

export const About: React.FC = () => {
  const { t } = useApp();

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-4xl mx-auto px-4">
        
        <div className="text-center mb-16 animate-slide-up">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
            {t('about_title')}
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            {t('about_desc')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20 animate-fade-in">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
              <Shield className="text-secondary" />
              {t('about_mission_title')}
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg">
              {t('about_mission_desc')}
            </p>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              We started Trust because we realized that official registration does not equal legitimacy. 
              By combining public data with rigorous internal audits, we create a safer ecosystem for everyone.
            </p>
          </div>
          <div className="relative">
             <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl blur-3xl transform rotate-3"></div>
             <div className="relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 rounded-2xl shadow-xl">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl text-center">
                    <span className="block text-3xl font-bold text-primary mb-1">10k+</span>
                    <span className="text-xs text-slate-500 uppercase">Companies</span>
                  </div>
                  <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl text-center">
                    <span className="block text-3xl font-bold text-secondary mb-1">99%</span>
                    <span className="text-xs text-slate-500 uppercase">Accuracy</span>
                  </div>
                  <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl text-center">
                    <span className="block text-3xl font-bold text-accent mb-1">24/7</span>
                    <span className="text-xs text-slate-500 uppercase">Monitoring</span>
                  </div>
                  <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl text-center">
                    <span className="block text-3xl font-bold text-gold mb-1">Sweden</span>
                    <span className="text-xs text-slate-500 uppercase">Focused</span>
                  </div>
                </div>
             </div>
          </div>
        </div>

        <div className="bg-slate-900 dark:bg-slate-800 rounded-2xl p-12 text-center text-white relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-blue-900/50 to-teal-900/50"></div>
           <div className="relative z-10">
             <Globe2 className="w-12 h-12 mx-auto mb-6 text-teal-400" />
             <h3 className="text-2xl font-bold mb-4">Join the Network</h3>
             <p className="text-slate-300 max-w-xl mx-auto">
               Are you a Swedish company looking to prove your trustworthiness? Contact us to begin the certification process.
             </p>
           </div>
        </div>

      </div>
    </div>
  );
};