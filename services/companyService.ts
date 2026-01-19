import { 
  collection, 
  getDocs, 
  getDoc, 
  setDoc, 
  doc, 
  updateDoc, 
  deleteDoc,
  addDoc,
  query, 
  where,
  limit,
  orderBy,
  startAt,
  endAt,
  Timestamp
} from 'firebase/firestore';
import { db } from '../firebaseConfig';
import { Company, OfficialData, TrustData, CertificationLevel, CSVRow } from '../types';
import { INITIAL_COMPANIES } from '../constants';

const COLLECTION_NAME = 'companies';
const MESSAGES_COLLECTION = 'contact_messages';

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: any;
}

export class CompanyService {
  private initialized = false;

  private async seedIfEmpty() {
    try {
      const snapshot = await getDocs(query(collection(db, COLLECTION_NAME), limit(1)));
      if (snapshot.empty) {
        console.log("Database empty, seeding initial companies...");
        for (const company of INITIAL_COMPANIES) {
          await setDoc(doc(db, COLLECTION_NAME, company.id), company);
        }
      }
      this.initialized = true;
    } catch (error: any) {
      if (error.code === 'permission-denied') {
        console.error("FIREBASE ERROR: Missing or insufficient permissions for companies collection.");
      }
      throw error;
    }
  }

  public async getSamples(count: number = 4): Promise<Company[]> {
    try {
      if (!this.initialized) await this.seedIfEmpty();
      const q = query(
        collection(db, COLLECTION_NAME), 
        where('trust.isCertified', '==', true),
        limit(count)
      );
      const snapshot = await getDocs(q);
      let results = snapshot.docs.map(doc => doc.data() as Company);
      if (results.length < count) {
        const fallbackQ = query(collection(db, COLLECTION_NAME), limit(count));
        const fallbackSnap = await getDocs(fallbackQ);
        results = fallbackSnap.docs.map(doc => doc.data() as Company);
      }
      return results.slice(0, count);
    } catch (error) {
      console.error("Error fetching samples:", error);
      throw error;
    }
  }

  public async search(searchQuery: string): Promise<Company[]> {
    try {
      if (!this.initialized) await this.seedIfEmpty();
      const qText = searchQuery.trim();
      if (!qText) return [];

      const docRef = doc(db, COLLECTION_NAME, qText);
      const docSnap = await getDoc(docRef);
      const exactMatch = docSnap.exists() ? [docSnap.data() as Company] : [];

      const nameQuery = query(
        collection(db, COLLECTION_NAME),
        orderBy('official.companyName'),
        startAt(qText),
        endAt(qText + '\uf8ff'),
        limit(10)
      );
      const snapshot = await getDocs(nameQuery);
      const nameMatches = snapshot.docs.map(doc => doc.data() as Company);

      const orgQuery = query(
        collection(db, COLLECTION_NAME),
        orderBy('official.organizationNumber'),
        startAt(qText),
        endAt(qText + '\uf8ff'),
        limit(10)
      );
      const orgSnap = await getDocs(orgQuery);
      const orgMatches = orgSnap.docs.map(doc => doc.data() as Company);

      const combined = [...exactMatch, ...nameMatches, ...orgMatches];
      return combined.filter((v, i, a) => a.findIndex(t => (t.id === v.id)) === i);
    } catch (error) {
      console.error("Search error:", error);
      throw error;
    }
  }

  public async saveCompany(company: Company): Promise<void> {
    const orgNum = company.official.organizationNumber.trim();
    if (!orgNum) throw new Error("Organization number required.");
    
    const docRef = doc(db, COLLECTION_NAME, orgNum);
    const dataToSave = JSON.parse(JSON.stringify({
      ...company,
      id: orgNum,
      trust: {
        ...company.trust,
        lastAssessed: new Date().toISOString().split('T')[0]
      }
    }));

    await setDoc(docRef, dataToSave);
  }

  public async deleteCompany(id: string): Promise<void> {
    if (!id) throw new Error("Document ID required for deletion.");
    const docRef = doc(db, COLLECTION_NAME, id);
    await deleteDoc(docRef);
  }

  public async sendContactMessage(name: string, email: string, message: string): Promise<void> {
    await addDoc(collection(db, MESSAGES_COLLECTION), {
      name,
      email,
      message,
      createdAt: Timestamp.now()
    });
  }

  public async getContactMessages(): Promise<ContactMessage[]> {
    const q = query(collection(db, MESSAGES_COLLECTION), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as ContactMessage[];
  }

  public async deleteMessage(id: string): Promise<void> {
    if (!id) throw new Error("No message ID provided for deletion.");
    const docRef = doc(db, MESSAGES_COLLECTION, id);
    await deleteDoc(docRef);
  }
}

export const companyService = new CompanyService();