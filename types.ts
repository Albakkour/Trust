
export enum CertificationLevel {
  NONE = 'None',
  VERIFIED = 'Verified',
  RECOMMENDED = 'Recommended',
  GOLD = 'Gold Partner',
  PLATINUM = 'Platinum Elite',
  TOP_TRUSTED = 'Top Trusted',
}

export interface OfficialData {
  companyName: string;
  organizationNumber: string;
  country: string;
  city: string;
  postalCode?: string;
  address?: string;
  companyForm: string;
  registrationDate?: string;
  businessDescription: string;
}

export interface TrustData {
  isCertified: boolean;
  level: CertificationLevel;
  trustScore: number;
  validUntil?: string;
  explanation: string;
  lastAssessed: string;
  badges?: string[];
}

export interface Company {
  id: string;
  official: OfficialData;
  trust: TrustData;
}

export interface CSVRow {
  name: string;
  orgNum: string;
  city: string;
  form: string;
  description: string;
}

export type ViewState = 'HOME' | 'SEARCH' | 'ADMIN' | 'DETAILS' | 'ABOUT' | 'CONTACT';
export type Language = 'en' | 'sv';
export type Theme = 'light' | 'dark';
