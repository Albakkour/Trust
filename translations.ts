import { Language } from './types';

type TranslationKeys = 
  | 'nav_home' | 'nav_search' | 'nav_admin' | 'nav_about' | 'nav_contact'
  | 'hero_badge' | 'hero_title_1' | 'hero_title_2' | 'hero_desc' | 'hero_btn'
  | 'feature_official_title' | 'feature_official_desc'
  | 'feature_trust_title' | 'feature_trust_desc'
  | 'feature_search_title' | 'feature_search_desc'
  | 'search_title' | 'search_subtitle' | 'search_placeholder' | 'search_no_results'
  | 'details_back' | 'details_cert_status' | 'details_uncertified' | 'details_official_data'
  | 'details_trust_assessment' | 'details_cert_rationale' | 'details_valid_until'
  | 'details_map_title' | 'details_open_maps'
  | 'about_title' | 'about_desc' | 'about_mission_title' | 'about_mission_desc'
  | 'contact_title' | 'contact_desc' | 'contact_name' | 'contact_email' | 'contact_msg' | 'contact_btn'
  | 'audit_title' | 'audit_subtitle'
  | 'audit_step1_title' | 'audit_step1_desc'
  | 'audit_step2_title' | 'audit_step2_desc'
  | 'audit_step3_title' | 'audit_step3_desc'
  | 'audit_step4_title' | 'audit_step4_desc'
  | 'audit_step5_title' | 'audit_step5_desc';

export const translations: Record<Language, Record<TranslationKeys, string>> = {
  en: {
    nav_home: 'Home',
    nav_search: 'Find Company',
    nav_admin: 'Admin',
    nav_about: 'About Us',
    nav_contact: 'Contact',
    hero_badge: 'The New Standard in Swedish Business Trust',
    hero_title_1: 'Verify with',
    hero_title_2: 'Confidence',
    hero_desc: 'Trust separates official registry data from real-world trust assessments. We provide the certification layer that official databases lack.',
    hero_btn: 'Search Company',
    feature_official_title: 'Official Registry Data',
    feature_official_desc: 'We sync directly with factual public records. Name, Organization Number, and Form are immutable facts we simply display.',
    feature_trust_title: 'Independent Certification',
    feature_trust_desc: 'Our "Trust Layer" is separate. We manually audit and certify companies, providing a gold stamp of approval.',
    feature_search_title: 'Transparent Search',
    feature_search_desc: 'Find any company instantly. We clearly visualize the difference between a registered company and a trusted company.',
    search_title: 'Find a Trusted Partner',
    search_subtitle: 'Search by Company Name or Organization Number',
    search_placeholder: 'e.g. \'Nordic Tech\' or \'556012-5790\'',
    search_no_results: 'No companies found matching',
    details_back: 'Back to Registry',
    details_cert_status: 'Certification Status',
    details_uncertified: 'Uncertified Entity',
    details_official_data: 'Official Registry Data',
    details_trust_assessment: 'Trust Assessment',
    details_cert_rationale: 'Certification Rationale',
    details_valid_until: 'Valid until',
    details_map_title: 'Location',
    details_open_maps: 'Open in Google Maps',
    about_title: 'About Trust',
    about_desc: 'We are building the future of B2B trust in the Nordics.',
    about_mission_title: 'Our Mission',
    about_mission_desc: 'To provide a transparent, reliable, and independent layer of trust on top of official business registries, enabling safer business relationships.',
    contact_title: 'Contact Us',
    contact_desc: 'Have questions about certification? Send us a message.',
    contact_name: 'Your Name',
    contact_email: 'Email Address',
    contact_msg: 'Message',
    contact_btn: 'Send Message',
    audit_title: 'Our Audit Process',
    audit_subtitle: 'Our analysts review official tax data, creditworthiness, cash liquidity, and profit trends before a certificate can be issued. Only 11.4% of companies meet our criteria.',
    audit_step1_title: 'Review',
    audit_step1_desc: 'We begin our audit by reviewing official tax records and corporate structure data.',
    audit_step2_title: 'Creditworthiness',
    audit_step2_desc: 'The company must achieve a high credit rating (A, AA, or AAA) from major credit bureaus.',
    audit_step3_title: 'Liquidity',
    audit_step3_desc: 'We verify a cash liquidity ratio of at least 100% to ensure short-term financial health.',
    audit_step4_title: 'Result',
    audit_step4_desc: 'The latest annual report must show a positive financial result and sustainable growth.',
    audit_step5_title: 'Certification',
    audit_step5_desc: 'Based on the result of all criteria, our certificate is issued based on the SNI code.'
  },
  sv: {
    nav_home: 'Hem',
    nav_search: 'Hitta Företag',
    nav_admin: 'Admin',
    nav_about: 'Om Oss',
    nav_contact: 'Kontakt',
    hero_badge: 'Den Nya Standarden för Affärstillit',
    hero_title_1: 'Verifiera med',
    hero_title_2: 'Säkerhet',
    hero_desc: 'Trust separerar officiell registerdata från verkliga förtroendebedömningar. Vi erbjuder certifieringslagret som officiella databaser saknar.',
    hero_btn: 'Sök Företag',
    feature_official_title: 'Officiell Registerdata',
    feature_official_desc: 'Vi synkroniserar direkt med faktiska offentliga register. Namn, organisationsnummer och bolagsform är fakta vi visar.',
    feature_trust_title: 'Oberoende Certifiering',
    feature_trust_desc: 'Vårt "Förtroendelager" är separat. Vi granskar och certifierar företag manuellt och ger en kvalitetsstämpel.',
    feature_search_title: 'Transparent Sökning',
    feature_search_desc: 'Hitta vilket företag som helst direkt. Vi visualiserar tydligt skillnaden mellan ett registrerat och ett betrott företag.',
    search_title: 'Hitta en Trygg Partner',
    search_subtitle: 'Sök på företagsnamn eller organisationsnummer',
    search_placeholder: 't.ex. \'Nordic Tech\' eller \'556012-5790\'',
    search_no_results: 'Inga företag hittades som matchar',
    details_back: 'Tillbaka till Register',
    details_cert_status: 'Certifieringsstatus',
    details_uncertified: 'Ej Certifierad',
    details_official_data: 'Officiell Registerdata',
    details_trust_assessment: 'Förtroendebedömning',
    details_cert_rationale: 'Motivering',
    details_valid_until: 'Giltig till',
    details_map_title: 'Plats',
    details_open_maps: 'Öppna i Google Maps',
    about_title: 'Om Trust',
    about_desc: 'Vi bygger framtiden för B2B-tillit i Norden.',
    about_mission_title: 'Vår Mission',
    about_mission_desc: 'Att tillhandahålla ett transparent, pålitligt och oberoende lager av tillit ovanpå officiella företagsregister.',
    contact_title: 'Kontakta Oss',
    contact_desc: 'Har du frågor om certifiering? Skicka ett meddelande.',
    contact_name: 'Ditt Namn',
    contact_email: 'E-postadress',
    contact_msg: 'Meddelande',
    contact_btn: 'Skicka Meddelande',
    audit_title: 'Vår Granskningsprocess',
    audit_subtitle: 'Våra analytiker granskar officiell skattedata, kreditvärdighet, likviditet och vinsttrender innan ett certifikat kan utfärdas. Endast 11,4 % av företagen uppfyller våra kriterier.',
    audit_step1_title: 'Genomgång',
    audit_step1_desc: 'Vi påbörjar vår granskning genom att kontrollera officiella skatteuppgifter och bolagsstruktur.',
    audit_step2_title: 'Kreditvärdighet',
    audit_step2_desc: 'Företaget måste uppnå ett högt kreditbetyg (A, AA eller AAA) från ledande kreditupplysningsföretag.',
    audit_step3_title: 'Likviditet',
    audit_step3_desc: 'Vi verifierar en kassalikviditet på minst 100 % för att säkerställa kortsiktig finansiell hälsa.',
    audit_step4_title: 'Resultat',
    audit_step4_desc: 'Den senaste årsredovisningen måste visa ett positivt ekonomiskt resultat och hållbar tillväxt.',
    audit_step5_title: 'Certifiering',
    audit_step5_desc: 'Baserat på resultatet av samtliga kriterier utfärdas vårt certifikat baserat på SNI-koden.'
  }
};

export const t = (lang: Language, key: TranslationKeys): string => {
  return translations[lang][key] || key;
};