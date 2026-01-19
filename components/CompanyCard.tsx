
import React, { useRef, useState } from 'react';
import { Company } from '../types';
import { ShieldCheck, MapPin, Building2, AlertCircle, ChevronRight } from 'lucide-react';

interface CompanyCardProps {
  company: Company;
  onClick: () => void;
}

export const CompanyCard: React.FC<CompanyCardProps> = ({ company, onClick }) => {
  const isCertified = company.trust.isCertified;
  const cardRef = useRef<HTMLDivElement>(null);
  const [spotlightPos, setSpotlightPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setSpotlightPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };
  
  return (
    <div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      className={`group relative p-8 rounded-[2rem] border transition-all duration-500 cursor-pointer overflow-hidden backdrop-blur-sm
        ${isCertified 
          ? 'bg-white/60 dark:bg-slate-900/60 border-secondary/20 hover:border-secondary/50' 
          : 'bg-white/40 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600 shadow-sm'
        }
      `}
    >
      {/* Spotlight Effect */}
      <div 
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(600px circle at ${spotlightPos.x}px ${spotlightPos.y}px, ${isCertified ? 'rgba(20, 184, 166, 0.08)' : 'rgba(148, 163, 184, 0.1)'}, transparent 40%)`,
        }}
      />

      <div className="flex justify-between items-start mb-6 relative z-10">
        <div>
          <h3 className="text-2xl font-black text-slate-900 dark:text-white tracking-tighter group-hover:text-primary transition-colors">
            {company.official.companyName}
          </h3>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500 mt-2">ID: {company.official.organizationNumber}</p>
        </div>
        <div className="transition-transform group-hover:scale-110 duration-500">
           {isCertified ? (
             <div className="flex items-center gap-1 bg-secondary/10 text-secondary px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-secondary/20 shadow-[0_0_15px_rgba(20,184,166,0.2)]">
               <ShieldCheck size={12} />
               {company.trust.level}
             </div>
           ) : (
             <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 text-slate-400 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-slate-200 dark:border-slate-700">
               <AlertCircle size={12} />
               Pending
             </div>
           )}
        </div>
      </div>

      <p className="mt-4 text-slate-500 dark:text-slate-400 line-clamp-2 relative z-10 leading-relaxed font-medium">
        {company.official.businessDescription}
      </p>

      <div className="mt-8 flex items-center justify-between relative z-10">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
            <MapPin size={14} />
            {company.official.city}
          </div>
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
            <Building2 size={14} />
            {company.official.companyForm}
          </div>
        </div>
        
        <div className="flex items-center gap-1 text-primary dark:text-white font-black text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
          Details <ChevronRight size={14} />
        </div>
      </div>

      {isCertified && (
        <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-secondary to-teal-400 w-0 group-hover:w-full transition-all duration-700"></div>
      )}
    </div>
  );
};
