
import React, { useState, useEffect } from 'react';
import { Search as SearchIcon, X, Loader2, ShieldAlert, Sparkles, Trophy } from 'lucide-react';
import { CompanyService } from '../services/companyService';
import { CompanyCard } from '../components/CompanyCard';
import { Company } from '../types';
import { useApp } from '../context';

interface SearchProps {
  onSelectCompany: (company: Company) => void;
  service: CompanyService;
}

export const Search: React.FC<SearchProps> = ({ onSelectCompany, service }) => {
  const { t } = useApp();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  const fetchSamples = async () => {
    setLoading(true);
    setError(null);
    setIsSearching(false);
    try {
      const data = await service.getSamples(4);
      setResults(data);
    } catch (e: any) {
      setError("Unable to connect to the database.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSamples();
  }, [service]);

  useEffect(() => {
    if (!query.trim()) {
      if (isSearching) fetchSamples();
      return;
    }

    const delayDebounceFn = setTimeout(async () => {
      setLoading(true);
      setIsSearching(true);
      try {
        const data = await service.search(query);
        setResults(data);
      } catch (e: any) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  const clearSearch = () => {
    setQuery('');
    fetchSamples();
  };

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-4xl mx-auto px-4">
        
        <div className="mb-10 text-center animate-slide-up">
          <h2 className="text-4xl font-black text-slate-900 dark:text-white mb-4 tracking-tight">
            {isSearching ? 'Registry Search' : t('search_title')}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 font-medium">
            {isSearching ? `Displaying matches for "${query}"` : t('search_subtitle')}
          </p>
        </div>

        <div className="relative mb-12 animate-slide-up" style={{animationDelay: '0.1s'}}>
          <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
            <SearchIcon className="h-6 w-6 text-slate-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-14 pr-4 py-5 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md border border-slate-200 dark:border-slate-800 rounded-2xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-xl dark:shadow-2xl text-xl font-medium"
            placeholder={t('search_placeholder')}
            value={query}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setQuery(e.target.value)}
          />
          {query && (
            <button 
              onClick={clearSearch}
              className="absolute inset-y-0 right-0 pr-5 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-white"
            >
              <X size={20} />
            </button>
          )}
        </div>

        <div className="space-y-4 animate-slide-up" style={{animationDelay: '0.2s'}}>
          {error ? (
            <div className="flex flex-col items-center justify-center py-20 px-6 bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-900/30 rounded-3xl text-center">
              <ShieldAlert className="w-12 h-12 text-red-500 mb-4" />
              <h3 className="text-lg font-black text-red-900 dark:text-red-400 mb-2">Access Error</h3>
              <p className="text-red-700 dark:text-red-500/80 mb-6 max-w-sm">{error}</p>
              <button 
                onClick={fetchSamples}
                className="px-6 py-2 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 transition-colors"
              >
                Retry Connection
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black uppercase tracking-widest text-slate-400">
                    {loading ? 'Querying Cloud...' : isSearching ? 'Search Results' : 'Featured Partners'}
                  </span>
                </div>
                {loading && <Loader2 className="w-4 h-4 text-primary animate-spin" />}
              </div>

              {loading && results.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20">
                  <Loader2 className="w-10 h-10 text-primary animate-spin mb-4" />
                  <p className="text-slate-400 font-medium">Accessing Cloud Firestore...</p>
                </div>
              ) : results.length === 0 ? (
                <div className="text-center py-20 bg-slate-100/50 dark:bg-slate-900/30 rounded-3xl border border-dashed border-slate-300 dark:border-slate-800">
                  <p className="text-slate-500 dark:text-slate-400 font-bold">
                    {isSearching ? `No matches found for "${query}"` : 'No companies available in registry.'}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {results.map((company: Company) => (
                    <CompanyCard 
                      key={company.id} 
                      company={company} 
                      onClick={() => onSelectCompany(company)} 
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
