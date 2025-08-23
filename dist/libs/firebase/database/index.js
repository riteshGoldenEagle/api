"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const configs_1 = __importDefault(require("../configs"));
class FirestoreService {
    constructor(collectionName) {
        this.collectionRef = configs_1.default.db.collection(collectionName);
    }
    // CREATE - Add a new document
    create(data, id) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let docRef;
                if (id) {
                    docRef = this.collectionRef.doc(id);
                    yield docRef.set(data);
                }
                else {
                    docRef = yield this.collectionRef.add(data);
                }
                return Object.assign(Object.assign({ id: docRef.id }, data), { createdAt: new Date(), updatedAt: new Date() });
            }
            catch (error) {
                throw new Error(`Create operation failed: ${error.message}`);
            }
        });
    }
    // READ - Get document by ID
    getById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const doc = yield this.collectionRef.doc(id).get();
                if (!doc.exists)
                    return null;
                return Object.assign({ id: doc.id }, doc.data());
            }
            catch (error) {
                throw new Error(`Get by ID operation failed: ${error.message}`);
            }
        });
    }
    // READ - Get all documents with optional querying
    getAll() {
        return __awaiter(this, arguments, void 0, function* (filters = {}, limit = 100, orderBy, orderDirection = "asc") {
            try {
                let query = this.collectionRef;
                Object.keys(filters).forEach((key) => {
                    const value = filters[key];
                    if (value !== undefined && value !== null) {
                        query = query.where(key, "==", value);
                    }
                });
                if (orderBy)
                    query = query.orderBy(orderBy, orderDirection);
                query = query.limit(limit);
                const snapshot = yield query.get();
                return snapshot.docs.map((doc) => (Object.assign({ id: doc.id }, doc.data())));
            }
            catch (error) {
                throw new Error(`Get all operation failed: ${error.message}`);
            }
        });
    }
    // READ - Query documents with advanced filtering
    query() {
        return __awaiter(this, arguments, void 0, function* (conditions = [], limit = 100, orderBy, orderDirection = "asc") {
            try {
                let query = this.collectionRef;
                conditions.forEach(({ field, operator, value }) => {
                    query = query.where(field, operator, value);
                });
                if (orderBy)
                    query = query.orderBy(orderBy, orderDirection);
                query = query.limit(limit);
                const snapshot = yield query.get();
                return snapshot.docs.map((doc) => (Object.assign({ id: doc.id }, doc.data())));
            }
            catch (error) {
                throw new Error(`Query operation failed: ${error.message}`);
            }
        });
    }
    // UPDATE - Update document by ID
    update(id, data) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const docRef = this.collectionRef.doc(id);
                const updateData = Object.assign(Object.assign({}, data), { updatedAt: new Date() });
                yield docRef.update(updateData);
                const updatedDoc = yield docRef.get();
                return Object.assign({ id: updatedDoc.id }, updatedDoc.data());
            }
            catch (error) {
                throw new Error(`Update operation failed: ${error.message}`);
            }
        });
    }
    // DELETE - Delete document by ID
    delete(id) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const docRef = this.collectionRef.doc(id);
                const doc = yield docRef.get();
                if (!doc.exists)
                    throw new Error("Document not found");
                yield docRef.delete();
                return { success: true, message: "Document deleted successfully", id };
            }
            catch (error) {
                throw new Error(`Delete operation failed: ${error.message}`);
            }
        });
    }
    // Check if document exists
    exists(id) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const doc = yield this.collectionRef.doc(id).get();
                return doc.exists;
            }
            catch (error) {
                throw new Error(`Exists check failed: ${error.message}`);
            }
        });
    }
    // Get document with specific field value
    getByField(field, value) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const snapshot = yield this.collectionRef.where(field, "==", value).limit(1).get();
                if (snapshot.empty)
                    return null;
                const doc = snapshot.docs[0];
                return Object.assign({ id: doc.id }, doc.data());
            }
            catch (error) {
                throw new Error(`Get by field operation failed: ${error.message}`);
            }
        });
    }
    // Batch operations
    batchCreate(documents) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const batch = configs_1.default.db.batch();
                const results = [];
                documents.forEach((docData) => {
                    const docRef = this.collectionRef.doc();
                    batch.set(docRef, Object.assign(Object.assign({}, docData), { createdAt: new Date(), updatedAt: new Date() }));
                    results.push(Object.assign({ id: docRef.id }, docData));
                });
                yield batch.commit();
                return results;
            }
            catch (error) {
                throw new Error(`Batch create operation failed: ${error.message}`);
            }
        });
    }
}
exports.default = FirestoreService;
