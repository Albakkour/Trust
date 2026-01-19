
import React, { useState, useEffect, useCallback } from 'react';
import { CompanyService, ContactMessage, companyService } from '../services/companyService';
import { Company, CertificationLevel, TrustData, OfficialData } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { 
  Search, Plus, Save, Trash2, Loader2, CheckCircle2, 
  Building2, ShieldCheck, X, AlertTriangle, AlertCircle, 
  RefreshCw, LogOut, User as UserIcon, Mail, Inbox, Clock, Reply, AlertOctagon
} from 'lucide-react';

interface AdminProps {
  service: CompanyService;
}

type AdminTab = 'REGISTRY' | 'MESSAGES';

export const Admin: React.FC<AdminProps> = ({ service }) => {
  const { currentUser, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<AdminTab>('REGISTRY');
  
  // Registry State
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Company[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [editingCompany, setEditingCompany] = useState<Company | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [uiMessage, setUiMessage] = useState<{ text: string, type: 'success' | 'error' | 'warning' } | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Messages State
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [msgLoading, setMsgLoading] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);
  const [deletingIds, setDeletingIds] = useState<Set<string>>(new Set());
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const fetchMessages = useCallback(async () => {
    setMsgLoading(true);
    try {
      const data = await companyService.getContactMessages();
      setMessages(data);
    } catch (e) {
      console.error("Error fetching messages:", e);
      setUiMessage({ text: "Failed to load messages. Database connection unstable.", type: 'error' });
    } finally {
      setMsgLoading(false);
    }
  }, []);

  useEffect(() => {
    if (activeTab === 'MESSAGES') {
      fetchMessages();
    }
  }, [activeTab, fetchMessages]);

  const performSearch = useCallback(async (val: string) => {
    if (!val.trim()) {
      setSearchResults([]);
      setShowResults(false);
      return;
    }
    setLoading(true);
    try {
      const data = await service.search(val);
      setSearchResults(data);
      setShowResults(true);
    } catch (e) {
      console.error("Admin search error:", e);
    } finally {
      setLoading(false);
    }
  }, [service]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchQuery) performSearch(searchQuery);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery, performSearch]);

  const handleSelect = (company: Company) => {
    setEditingCompany(JSON.parse(JSON.stringify(company))); 
    setIsNew(false);
    setShowResults(false);
    setSearchQuery('');
    setSaveStatus('idle');
    setUiMessage(null);
    setShowDeleteConfirm(false);
  };

  const handleCreateNew = () => {
    const empty: Company = {
      id: '',
      official: {
        companyName: '',
        organizationNumber: '',
        country: 'Sweden',
        city: '',
        companyForm: 'AB',
        businessDescription: ''
      },
      trust: {
        isCertified: false,
        level: CertificationLevel.NONE,
        trustScore: 0,
        explanation: 'Initial registration.',
        lastAssessed: new Date().toISOString().split('T')[0]
      }
    };
    setEditingCompany(empty);
    setIsNew(true);
    setShowResults(false);
    setSaveStatus('idle');
    setUiMessage(null);
    setShowDeleteConfirm(false);
  };

  const handleSave = async () => {
    if (!editingCompany) return;
    const orgNum = editingCompany.official.organizationNumber.trim();
    if (!orgNum) {
      setUiMessage({ text: "Organization Number is required.", type: 'error' });
      return;
    }
    
    setSaving(true);
    setSaveStatus('idle');
    setUiMessage(null);
    try {
      await service.saveCompany(editingCompany);
      setSaveStatus('success');
      setUiMessage({ text: "Company record updated successfully.", type: 'success' });
      setIsNew(false);
      setEditingCompany(prev => prev ? { ...prev, id: orgNum } : null);
      setTimeout(() => {
        setSaveStatus('idle');
        setUiMessage(null);
      }, 4000);
    } catch (e: any) {
      console.error("Save error:", e);
      setSaveStatus('error');
      setUiMessage({ text: `Save failed: ${e.message}`, type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const executeDelete = async () => {
    if (!editingCompany || isNew) return;
    const confirmName = editingCompany.official.companyName;
    const confirmId = editingCompany.id;

    setSaving(true);
    setUiMessage(null);
    try {
      await service.deleteCompany(confirmId);
      setEditingCompany(null);
      setSearchQuery('');
      setSearchResults([]);
      setShowResults(false);
      setShowDeleteConfirm(false);
      setUiMessage({ text: `"${confirmName}" removed from registry.`, type: 'success' });
      setTimeout(() => setUiMessage(null), 5000);
    } catch (e: any) {
      console.error("Delete error:", e);
      setUiMessage({ text: `Deletion failed: ${e.message}`, type: 'error' });
      setShowDeleteConfirm(false);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteMessage = async (id: string) => {
    setDeletingIds(prev => new Set(prev).add(id));
    setUiMessage(null);
    
    try {
      await companyService.deleteMessage(id);
      setMessages(prev => prev.filter(m => m.id !== id));
      if (selectedMessage?.id === id) setSelectedMessage(null);
      setConfirmDeleteId(null);
      setUiMessage({ text: "Message deleted successfully.", type: 'success' });
      setTimeout(() => setUiMessage(null), 3000);
    } catch (e: any) {
      console.error("Delete Error:", e);
      let errorMsg = `Failed to delete: ${e.message || 'Unknown error'}`;
      if (e.code === 'permission-denied') {
        errorMsg = "Security Error: Your Firestore rules deny deletions. Check Firebase Console.";
      }
      setUiMessage({ text: errorMsg, type: 'error' });
    } finally {
      setDeletingIds(prev => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }
  };

  const updateOfficial = (fields: Partial<OfficialData>) => {
    setEditingCompany(prev => prev ? { ...prev, official: { ...prev.official, ...fields } } : null);
  };

  const updateTrust = (fields: Partial<TrustData>) => {
    setEditingCompany(prev => prev ? { ...prev, trust: { ...prev.trust, ...fields } } : null);
  };

  return (
    <div className="pt-24 pb-20 min-h-screen px-4 max-w-6xl mx-auto relative z-10">
      
      {/* Header */}
      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter uppercase italic">Registry Admin</h1>
            <div className="px-3 py-1 bg-green-500/10 border border-green-500/20 text-green-600 dark:text-green-400 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
              Live Instance
            </div>
          </div>
          <p className="text-slate-500 font-medium tracking-tight flex items-center gap-2">
            <UserIcon size={14} />
            Logged in: <span className="text-slate-900 dark:text-slate-300 font-bold">{currentUser?.email}</span>
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <button onClick={() => logout()} className="flex items-center justify-center gap-2 px-5 py-3 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 rounded-xl font-bold hover:bg-slate-50 dark:hover:bg-slate-900 transition-all text-sm">
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-4 bg-slate-100 dark:bg-slate-900 p-1.5 rounded-2xl w-fit">
          <button 
            onClick={() => { setActiveTab('REGISTRY'); setUiMessage(null); }}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-black text-sm uppercase tracking-widest transition-all ${activeTab === 'REGISTRY' ? 'bg-white dark:bg-slate-800 text-primary shadow-sm' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}
          >
            <Building2 size={16} />
            Registry
          </button>
          <button 
            onClick={() => { setActiveTab('MESSAGES'); setUiMessage(null); }}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-black text-sm uppercase tracking-widest transition-all relative ${activeTab === 'MESSAGES' ? 'bg-white dark:bg-slate-800 text-secondary shadow-sm' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}
          >
            <Inbox size={16} />
            Inbox
            {messages.length > 0 && <span className="absolute -top-1 -right-1 w-5 h-5 bg-secondary text-white text-[10px] flex items-center justify-center rounded-full border-2 border-white dark:border-slate-900">{messages.length}</span>}
          </button>
        </div>

        {activeTab === 'MESSAGES' && (
          <button 
            onClick={fetchMessages}
            disabled={msgLoading}
            className="flex items-center gap-2 px-4 py-2 text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-white transition-colors text-sm font-bold disabled:opacity-50"
          >
            <RefreshCw size={16} className={msgLoading ? 'animate-spin' : ''} />
            Refresh
          </button>
        )}
      </div>

      {/* Notification Area */}
      {uiMessage && (
        <div className={`mb-8 p-4 rounded-2xl border flex items-start gap-4 animate-fade-in ${
          uiMessage.type === 'success' ? 'bg-green-50 dark:bg-green-900/10 border-green-200 dark:border-green-900/30 text-green-700 dark:text-green-400' :
          uiMessage.type === 'error' ? 'bg-red-50 dark:bg-red-900/20 border-red-500 dark:border-red-500/30 text-red-700 dark:text-red-400' :
          'bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
        }`}>
          {uiMessage.type === 'error' ? <AlertOctagon size={20} className="mt-0.5" /> : <CheckCircle2 size={20} className="mt-0.5" />}
          <div>
            <p className="font-black text-sm uppercase tracking-tight">{uiMessage.type === 'error' ? 'Registry Error' : 'Success'}</p>
            <p className="font-medium text-xs mt-0.5">{uiMessage.text}</p>
          </div>
          <button onClick={() => setUiMessage(null)} className="ml-auto p-1 opacity-60 hover:opacity-100"><X size={16} /></button>
        </div>
      )}

      {activeTab === 'REGISTRY' ? (
        <>
          <div className="flex items-center justify-between mb-8">
            <div className="relative flex-grow mr-4">
              <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                {loading ? <Loader2 className="w-5 h-5 text-primary animate-spin" /> : <Search className="w-5 h-5 text-slate-400" />}
              </div>
              <input
                type="text"
                className="block w-full pl-14 pr-4 py-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all shadow-lg text-lg"
                placeholder="Search Registry..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setShowResults(true)}
              />
              {showResults && searchQuery && (
                <div className="absolute top-full left-0 w-full mt-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl z-[110] overflow-hidden max-h-[400px] overflow-y-auto">
                   {searchResults.map(c => (
                     <button key={c.id} onClick={() => handleSelect(c)} className="w-full p-5 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors border-b border-slate-100 dark:border-slate-800 last:border-0 group text-left">
                       <div>
                         <div className="font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">{c.official.companyName}</div>
                         <div className="text-xs text-slate-400 font-mono mt-1">{c.official.organizationNumber}</div>
                       </div>
                       <CheckCircle2 size={16} className="text-slate-200 group-hover:text-primary" />
                     </button>
                   ))}
                </div>
              )}
            </div>
            <button onClick={handleCreateNew} className="flex items-center justify-center gap-2 px-8 py-5 bg-primary text-white rounded-2xl font-black hover:scale-105 transition-all shadow-xl shadow-primary/20 whitespace-nowrap">
              <Plus size={20} />
              Register
            </button>
          </div>

          {editingCompany && (
            <div className="space-y-8 animate-slide-up">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tighter italic">
                  {isNew ? 'New Registration' : 'Edit Document'}
                </h2>
                <button onClick={() => setEditingCompany(null)} className="p-2 text-slate-400 hover:text-white"><X size={24} /></button>
              </div>
              {/* Existing form fields for Registry stay as they were */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pb-20">
                <div className="bg-white/60 dark:bg-slate-950/60 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-[2.5rem] p-8 shadow-2xl">
                  <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6">Official Facts</h3>
                  <div className="space-y-4">
                    <input type="text" value={editingCompany.official.companyName} onChange={e => updateOfficial({ companyName: e.target.value })} className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 font-bold" placeholder="Legal Entity Name" />
                    <input type="text" disabled={!isNew} value={editingCompany.official.organizationNumber} onChange={e => updateOfficial({ organizationNumber: e.target.value })} className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 font-bold" placeholder="Org ID (55XXXX-XXXX)" />
                    <textarea value={editingCompany.official.businessDescription} onChange={e => updateOfficial({ businessDescription: e.target.value })} rows={4} className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 font-medium" placeholder="Business Context" />
                  </div>
                </div>
                <div className="bg-white/60 dark:bg-slate-950/60 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-[2.5rem] p-8 shadow-2xl">
                  <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6">Trust Logic</h3>
                  <div className="space-y-4">
                    <label className="flex items-center gap-3 py-2 cursor-pointer">
                      <input type="checkbox" checked={editingCompany.trust.isCertified} onChange={e => updateTrust({ isCertified: e.target.checked })} className="w-6 h-6 rounded-lg text-secondary focus:ring-secondary" />
                      <span className="font-bold">Verified & Active</span>
                    </label>
                    <select value={editingCompany.trust.level} onChange={e => updateTrust({ level: e.target.value as CertificationLevel })} className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 font-bold">
                      {Object.values(CertificationLevel).map(l => <option key={l} value={l}>{l}</option>)}
                    </select>
                    <input type="number" value={editingCompany.trust.trustScore} onChange={e => updateTrust({ trustScore: parseInt(e.target.value) || 0 })} className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 font-bold" placeholder="Trust Score (0-100)" />
                    <button onClick={handleSave} disabled={saving} className="w-full py-5 bg-slate-900 dark:bg-white text-white dark:text-slate-950 rounded-2xl font-black text-lg transition-all hover:scale-[1.02]">
                      {saving ? <Loader2 className="animate-spin" /> : 'Apply Updates'}
                    </button>
                    {!isNew && (
                      <button onClick={executeDelete} className="w-full py-3 text-red-500 font-bold hover:bg-red-50 dark:hover:bg-red-900/10 rounded-xl transition-all mt-4">Delete Permanently</button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="animate-fade-in">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Sidebar List */}
            <div className="lg:col-span-1 space-y-4 max-h-[70vh] overflow-y-auto pr-2 custom-scrollbar">
              {msgLoading && messages.length === 0 ? (
                <div className="flex justify-center py-20"><Loader2 className="animate-spin text-secondary" size={32} /></div>
              ) : messages.length === 0 ? (
                <div className="p-10 text-center text-slate-500 border border-dashed border-slate-200 dark:border-slate-800 rounded-[2.5rem]">No messages received yet.</div>
              ) : (
                messages.map(m => (
                  <div 
                    key={m.id}
                    className={`group relative w-full p-5 rounded-[2rem] border transition-all duration-300 ${selectedMessage?.id === m.id ? 'bg-secondary/10 border-secondary ring-1 ring-secondary' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-600'}`}
                  >
                    <div 
                      className="cursor-pointer"
                      onClick={() => { setSelectedMessage(m); setConfirmDeleteId(null); }}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-black text-slate-900 dark:text-white tracking-tight line-clamp-1">{m.name}</span>
                        <span className="text-[10px] text-slate-400 whitespace-nowrap flex items-center gap-1">
                          <Clock size={10} />
                          {m.createdAt?.toDate ? m.createdAt.toDate().toLocaleDateString() : 'New'}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 line-clamp-1 font-medium mb-2">{m.email}</p>
                      <p className="text-xs text-slate-400 italic line-clamp-2">"{m.message}"</p>
                    </div>

                    {/* Quick Delete Overlay for List Item */}
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      {deletingIds.has(m.id) ? (
                        <Loader2 className="animate-spin text-red-500" size={16} />
                      ) : (
                        <button 
                          onClick={(e) => { e.stopPropagation(); setConfirmDeleteId(m.id); }}
                          className="p-2 text-slate-300 hover:text-red-500 bg-white/50 dark:bg-slate-800/50 rounded-full"
                          title="Quick delete"
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Content View */}
            <div className="lg:col-span-2">
              {selectedMessage ? (
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2.5rem] p-10 shadow-2xl animate-slide-up sticky top-24">
                  <div className="flex justify-between items-start mb-8">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-slate-900 dark:text-white">
                        <UserIcon size={28} />
                      </div>
                      <div>
                        <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight leading-none mb-1">{selectedMessage.name}</h2>
                        <a href={`mailto:${selectedMessage.email}`} className="text-primary font-bold text-sm hover:underline">{selectedMessage.email}</a>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      {confirmDeleteId === selectedMessage.id ? (
                        <div className="flex items-center gap-1 animate-fade-in">
                          <button 
                             onClick={() => handleDeleteMessage(selectedMessage.id)}
                             disabled={deletingIds.has(selectedMessage.id)}
                             className="px-4 py-2 bg-red-600 text-white text-xs font-black rounded-xl hover:bg-red-700 shadow-lg shadow-red-500/20 disabled:opacity-50"
                          >
                            {deletingIds.has(selectedMessage.id) ? 'DELETING...' : 'CONFIRM?'}
                          </button>
                          <button 
                            onClick={() => setConfirmDeleteId(null)}
                            className="p-2 text-slate-400 hover:text-slate-900 dark:hover:text-white"
                          >
                            <X size={18} />
                          </button>
                        </div>
                      ) : (
                        <button 
                          onClick={() => setConfirmDeleteId(selectedMessage.id)} 
                          className="p-3 text-slate-400 hover:text-red-500 rounded-xl transition-all"
                          title="Delete message"
                        >
                          <Trash2 size={20} />
                        </button>
                      )}
                      <button onClick={() => setSelectedMessage(null)} className="p-3 text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-xl">
                        <X size={20} />
                      </button>
                    </div>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-950/50 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800/50 mb-10 min-h-[150px]">
                    <p className="text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed font-medium text-lg">
                      {selectedMessage.message}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">
                      Received: {selectedMessage.createdAt?.toDate ? selectedMessage.createdAt.toDate().toLocaleString() : 'Just now'}
                    </span>
                    <a 
                      href={`mailto:${selectedMessage.email}?subject=Regarding your message to Trust`}
                      className="flex items-center gap-2 px-10 py-5 bg-secondary text-white font-black rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-xl shadow-secondary/20"
                    >
                      <Reply size={18} />
                      Reply via Email
                    </a>
                  </div>
                </div>
              ) : (
                <div className="h-full min-h-[400px] flex flex-col items-center justify-center bg-slate-50/50 dark:bg-slate-900/50 border border-dashed border-slate-200 dark:border-slate-800 rounded-[3rem] text-center p-12">
                   <Inbox size={48} className="text-slate-300 dark:text-slate-700 mb-6" />
                   <h3 className="text-xl font-black text-slate-400 dark:text-slate-500 mb-2 tracking-tight uppercase italic">Secure Inbox Active</h3>
                   <p className="text-slate-400 dark:text-slate-600 max-w-xs mx-auto font-medium text-sm">Select an inquiry from the sidebar to manage, delete, or respond to the user.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
