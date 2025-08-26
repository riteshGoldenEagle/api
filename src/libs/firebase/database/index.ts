import {
  CollectionReference,
  DocumentData,
  QueryDocumentSnapshot,
  WhereFilterOp,
  FieldValue
} from "firebase-admin/firestore";
import firebase from "../configs";


export default class FirestoreService<T extends DocumentData> {
  private collectionRef: CollectionReference<T>;

  constructor(collectionName: string) {
    this.collectionRef = firebase.db.collection(collectionName) as CollectionReference<T>;
  }

  // CREATE - Add a new document
  async create(data: T, id?: string): Promise<T & { id: string }> {
    try {
      const timestamp = FieldValue.serverTimestamp(); // Firestore-managed time
      const payload = {
        ...data,
        role:"USER",
        createdAt: timestamp,
        updatedAt: timestamp,
      };
      let docRef;
      if (id) {
        docRef = this.collectionRef.doc(id);
        await docRef.set(payload);
      } else {
        docRef = await this.collectionRef.add(payload);
      }

      return {
        id: docRef.id,
        ...data, // return plain data
        createdAt: new Date(),
        updatedAt: new Date(),
      } as T & { id: string };
    } catch (error: any) {
      throw new Error(`Create operation failed: ${error.message}`);
    }
  }

  // READ - Get document by ID
  async getById(id: string): Promise<(T & { id: string }) | null> {
    try {
      const doc = await this.collectionRef.doc(id).get();

      if (!doc.exists) return null;

      return { id: doc.id, ...doc.data() } as T & { id: string };
    } catch (error: any) {
      throw new Error(`Get by ID operation failed: ${error.message}`);
    }
  }

  // READ - Get all documents with optional querying
  async getAll(
    filters: Partial<Record<keyof T, any>> = {},
    limit = 100,
    orderBy?: keyof T,
    orderDirection: "asc" | "desc" = "asc"
  ): Promise<(T & { id: string })[]> {
    try {
      let query: FirebaseFirestore.Query<T> = this.collectionRef;

      Object.keys(filters).forEach((key) => {
        const value = filters[key as keyof T];
        if (value !== undefined && value !== null) {
          query = query.where(key as string, "==" as WhereFilterOp, value);
        }
      });

      if (orderBy) query = query.orderBy(orderBy as string, orderDirection);
      query = query.limit(limit);

      const snapshot = await query.get();
      return snapshot.docs.map(
        (doc: QueryDocumentSnapshot<T>) => ({ id: doc.id, ...doc.data() } as T & { id: string })
      );
    } catch (error: any) {
      throw new Error(`Get all operation failed: ${error.message}`);
    }
  }

  // READ - Query documents with advanced filtering
  async query(
    conditions: { field: keyof T; operator: WhereFilterOp; value: any }[] = [],
    limit = 100,
    orderBy?: keyof T,
    orderDirection: "asc" | "desc" = "asc"
  ): Promise<(T & { id: string })[]> {
    try {
      let query: FirebaseFirestore.Query<T> = this.collectionRef;

      conditions.forEach(({ field, operator, value }) => {
        query = query.where(field as string, operator, value);
      });

      if (orderBy) query = query.orderBy(orderBy as string, orderDirection);
      query = query.limit(limit);

      const snapshot = await query.get();
      return snapshot.docs.map(
        (doc: QueryDocumentSnapshot<T>) => ({ id: doc.id, ...doc.data() } as T & { id: string })
      );
    } catch (error: any) {
      throw new Error(`Query operation failed: ${error.message}`);
    }
  }

  // UPDATE - Update document by ID
  async update(id: string, data: Partial<T>): Promise<T & { id: string }> {
    try {
      const docRef = this.collectionRef.doc(id);
      const updateData = { ...data, updatedAt: new Date() };

      await docRef.update(updateData as Partial<T>);

      const updatedDoc = await docRef.get();
      return { id: updatedDoc.id, ...updatedDoc.data() } as T & { id: string };
    } catch (error: any) {
      throw new Error(`Update operation failed: ${error.message}`);
    }
  }

  // DELETE - Delete document by ID
  async delete(id: string): Promise<{ success: boolean; message: string; id: string }> {
    try {
      const docRef = this.collectionRef.doc(id);
      const doc = await docRef.get();

      if (!doc.exists) throw new Error("Document not found");

      await docRef.delete();

      return { success: true, message: "Document deleted successfully", id };
    } catch (error: any) {
      throw new Error(`Delete operation failed: ${error.message}`);
    }
  }

  // Check if document exists
  async exists(id: string): Promise<boolean> {
    try {
      const doc = await this.collectionRef.doc(id).get();
      return doc.exists;
    } catch (error: any) {
      throw new Error(`Exists check failed: ${error.message}`);
    }
  }

  // Get document with specific field value
  async getByField(field: keyof T, value: any): Promise<(T & { id: string }) | null> {
    try {
      const snapshot = await this.collectionRef.where(field as string, "==", value).limit(1).get();

      if (snapshot.empty) return null;

      const doc = snapshot.docs[0];
      return { id: doc.id, ...doc.data() } as T & { id: string };
    } catch (error: any) {
      throw new Error(`Get by field operation failed: ${error.message}`);
    }
  }

  // Batch operations
  async batchCreate(documents: T[]): Promise<(T & { id: string })[]> {
    try {
      const batch = firebase.db.batch();
      const results: (T & { id: string })[] = [];

      documents.forEach((docData) => {
        const docRef = this.collectionRef.doc();
        batch.set(docRef, { ...docData, createdAt: new Date(), updatedAt: new Date() } as T);
        results.push({ id: docRef.id, ...docData } as T & { id: string });
      });

      await batch.commit();
      return results;
    } catch (error: any) {
      throw new Error(`Batch create operation failed: ${error.message}`);
    }
  }
}
