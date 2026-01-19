
import React, { useState } from 'react';
import { useApp } from '../context';
import { Mail, MapPin, Send, ExternalLink, Phone, Loader2 } from 'lucide-react';
import { companyService } from '../services/companyService';

export const Contact: React.FC = () => {
  const { t } = useApp();
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await companyService.sendContactMessage(formData.name, formData.email, formData.message);
      setSent(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSent(false), 5000);
    } catch (err) {
      console.error("Failed to send message:", err);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const addressQuery = "Bruksgatan 1, 291 59 Kristianstad";
  const encodedAddress = encodeURIComponent(addressQuery);

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-6xl mx-auto px-4">
        
        <div className="text-center mb-16 animate-slide-up">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
            {t('contact_title')}
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            {t('contact_desc')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          <div className="space-y-6 animate-slide-up" style={{animationDelay: '0.1s'}}>
             <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-lg space-y-8">
                <div className="flex items-start gap-4">
                   <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-primary">
                     <Mail size={24} />
                   </div>
                   <div>
                     <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Email</h3>
                     <p className="text-slate-600 dark:text-slate-400 mb-2">For general inquiries and verification requests.</p>
                     <a href="mailto:Mohamedbkoor@hotmail.com" className="text-primary font-medium hover:underline">Mohamedbkoor@hotmail.com</a>
                   </div>
                </div>

                <div className="flex items-start gap-4">
                   <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg text-accent">
                     <Phone size={24} />
                   </div>
                   <div>
                     <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Phone</h3>
                     <p className="text-slate-600 dark:text-slate-400 mb-2">Speak directly with our trust experts.</p>
                     <a href="tel:0728409630" className="text-slate-900 dark:text-white font-bold hover:text-primary transition-colors">072-840 96 30</a>
                   </div>
                </div>

                <div className="flex items-start gap-4">
                   <div className="p-3 bg-teal-100 dark:bg-teal-900/30 rounded-lg text-secondary">
                     <MapPin size={24} />
                   </div>
                   <div>
                     <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Office</h3>
                     <p className="text-slate-600 dark:text-slate-400 mb-2">Come visit us for a coffee.</p>
                     <span className="text-slate-900 dark:text-white font-medium block">Bruksgatan 1</span>
                     <span className="text-slate-900 dark:text-white font-medium block">291 59 Kristianstad, Sweden</span>
                   </div>
                </div>
             </div>

             <div className="bg-white dark:bg-slate-900 p-3 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-lg overflow-hidden group">
                <div className="w-full h-72 bg-slate-100 dark:bg-slate-800 rounded-xl overflow-hidden relative z-0">
                   <iframe
                     title="TRUST Office Location"
                     width="100%"
                     height="100%"
                     style={{ border: 0 }}
                     loading="lazy"
                     allowFullScreen
                     referrerPolicy="no-referrer-when-downgrade"
                     src={`https://maps.google.com/maps?q=${encodedAddress}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                     className="w-full h-full"
                   ></iframe>
                </div>
                <div className="pt-3 flex justify-end">
                   <a 
                    href={`https://www.google.com/maps/search/?api=1&query=${encodedAddress}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg text-sm font-semibold hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors"
                   >
                     Get Directions on Google Maps <ExternalLink size={14}/>
                   </a>
                </div>
             </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl animate-slide-up h-fit" style={{animationDelay: '0.2s'}}>
            {sent ? (
              <div className="flex flex-col items-center justify-center text-center py-20 animate-fade-in">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center text-green-600 dark:text-green-400 mb-4 animate-bounce">
                  <Send size={32} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Message Received!</h3>
                <p className="text-slate-500">Thank you for contacting Trust. Our team will review your message and reach out to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">{t('contact_name')}</label>
                  <input 
                    type="text" 
                    required 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:ring-2 focus:ring-secondary focus:border-transparent transition-all placeholder-slate-400"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">{t('contact_email')}</label>
                  <input 
                    type="email" 
                    required 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:ring-2 focus:ring-secondary focus:border-transparent transition-all placeholder-slate-400"
                    placeholder="john@company.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">{t('contact_msg')}</label>
                  <textarea 
                    required 
                    rows={5} 
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:ring-2 focus:ring-secondary focus:border-transparent transition-all placeholder-slate-400"
                    placeholder="How can I get my company certified?"
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full py-4 bg-gradient-to-r from-secondary to-teal-600 hover:to-teal-500 text-white font-bold rounded-lg shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {loading ? <Loader2 className="animate-spin" size={18} /> : <Send size={18} />}
                  {t('contact_btn')}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};
