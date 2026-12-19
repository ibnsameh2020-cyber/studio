
/**
 * @fileOverview Server-side Firestore fetcher using REST API for SEO and Metadata.
 */

const PROJECT_ID = 'studio-682444090-a63bd';
const BASE_URL = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents`;

export async function getDocumentsServer(collection: string) {
  try {
    const res = await fetch(`${BASE_URL}/${collection}?mask.fieldPaths=date&orderBy=date desc`, {
      next: { revalidate: 3600 }, // Cache for 1 hour (ISR)
    });
    
    if (!res.ok) return [];
    
    const data = await res.json();
    if (!data.documents) return [];

    return data.documents.map((doc: any) => {
      const fields = doc.fields;
      const result: any = { id: doc.name.split('/').pop() };
      
      for (const key in fields) {
        if (fields[key].stringValue !== undefined) result[key] = fields[key].stringValue;
        else if (fields[key].timestampValue !== undefined) result[key] = fields[key].timestampValue;
        else if (fields[key].integerValue !== undefined) result[key] = parseInt(fields[key].integerValue, 10);
        else if (fields[key].arrayValue) {
          result[key] = fields[key].arrayValue.values?.map((v: any) => v.stringValue || v.timestampValue || v.integerValue) || [];
        }
        else if (fields[key].booleanValue !== undefined) result[key] = fields[key].booleanValue;
      }
      return result;
    });
  } catch (error) {
    console.error(`Error fetching ${collection} from Firestore REST:`, error);
    return [];
  }
}

export async function getDocumentServer(collection: string, id: string) {
  try {
    const res = await fetch(`${BASE_URL}/${collection}/${id}`, {
      next: { revalidate: 3600 },
    });
    
    if (!res.ok) return null;
    
    const doc = await res.json();
    const fields = doc.fields;
    const result: any = { id: doc.name.split('/').pop() };
    
    for (const key in fields) {
      if (fields[key].stringValue !== undefined) result[key] = fields[key].stringValue;
      else if (fields[key].timestampValue !== undefined) result[key] = fields[key].timestampValue;
      else if (fields[key].integerValue !== undefined) result[key] = parseInt(fields[key].integerValue, 10);
      else if (fields[key].arrayValue) {
        result[key] = fields[key].arrayValue.values?.map((v: any) => v.stringValue || v.timestampValue || v.integerValue) || [];
      }
      else if (fields[key].booleanValue !== undefined) result[key] = fields[key].booleanValue;
    }
    return result;
  } catch (error) {
    console.error(`Error fetching ${collection}/${id} from Firestore REST:`, error);
    return null;
  }
}
