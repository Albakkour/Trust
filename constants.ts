
import { Company, CertificationLevel } from './types';

export const INITIAL_COMPANIES: Company[] = [
  {
    id: '556012-3456',
    official: {
      companyName: 'Nordic Tech Solutions AB',
      organizationNumber: '556012-3456',
      country: 'Sweden',
      city: 'Stockholm',
      postalCode: '111 22',
      address: 'Kungsgatan 12',
      companyForm: 'AB',
      registrationDate: '2015-04-12',
      businessDescription: 'Consulting services in IT, cloud infrastructure, and cybersecurity solutions for enterprise clients.'
    },
    trust: {
      isCertified: true,
      level: CertificationLevel.TOP_TRUSTED,
      explanation: 'Audited financial stability AAA and zero consumer complaints in 24 months.',
      trustScore: 98,
      validUntil: '2025-12-31',
      lastAssessed: '2024-01-01',
      badges: ['AAA Rated', 'Secure', 'Eco-Aware']
    }
  },
  {
    id: '969788-1234',
    official: {
      companyName: 'Svenska Bygg & Badrum HB',
      organizationNumber: '969788-1234',
      country: 'Sweden',
      city: 'Gothenburg',
      postalCode: '411 01',
      address: 'Avenyn 5',
      companyForm: 'HB',
      registrationDate: '2018-08-20',
      businessDescription: 'Renovation of bathrooms and kitchens. General construction work for private households.'
    },
    trust: {
      isCertified: true,
      level: CertificationLevel.RECOMMENDED,
      explanation: 'Verified licenses for wet room construction. Good customer reviews.',
      trustScore: 85,
      validUntil: '2025-06-30',
      lastAssessed: '2024-02-15',
      badges: ['Verified License']
    }
  },
  {
    id: '559000-9999',
    official: {
      companyName: 'Oklart Import AB',
      organizationNumber: '559000-9999',
      country: 'Sweden',
      city: 'Malmö',
      postalCode: '211 15',
      address: 'Stortorget 1',
      companyForm: 'AB',
      registrationDate: '2023-01-10',
      businessDescription: 'Import of electronic goods and accessories. E-commerce retail.'
    },
    trust: {
      isCertified: false,
      level: CertificationLevel.NONE,
      explanation: 'Pending comprehensive audit. Insufficient history for certification.',
      trustScore: 45,
      lastAssessed: '2024-03-01',
      badges: []
    }
  },
  {
    id: '556999-8888',
    official: {
      companyName: 'Green Energy North AB',
      organizationNumber: '556999-8888',
      country: 'Sweden',
      city: 'Umeå',
      postalCode: '903 26',
      address: 'Rådhusesplanaden 2',
      companyForm: 'AB',
      registrationDate: '2020-02-15',
      businessDescription: 'Sustainable energy solutions, solar panel installation, and wind power consulting.'
    },
    trust: {
      isCertified: true,
      level: CertificationLevel.VERIFIED,
      explanation: 'Verified registration and tax compliance.',
      trustScore: 78,
      validUntil: '2024-12-31',
      lastAssessed: '2023-12-10',
      badges: ['Green Tech', 'Verified']
    }
  }
];
