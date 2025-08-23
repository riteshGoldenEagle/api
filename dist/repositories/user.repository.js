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
const configs_1 = __importDefault(require("@/libs/firebase/configs"));
const database_1 = __importDefault(require("@/libs/firebase/database"));
const http_errors_1 = __importDefault(require("http-errors"));
const userDB = new database_1.default("users");
class UserRepository {
    constructor() {
        this.create = (user) => __awaiter(this, void 0, void 0, function* () {
            try {
                const data = yield userDB.create(user);
                return data;
            }
            catch (error) {
                throw new http_errors_1.default.InternalServerError("InternalServerError");
            }
        });
        this.findByEmail = (credentials) => __awaiter(this, void 0, void 0, function* () {
            try {
                const data = yield userDB.getByField("email", credentials.email);
                return data;
            }
            catch (error) {
                console.log(error);
                throw new http_errors_1.default.InternalServerError("InternalServerError");
            }
        });
        this.findById = (credentials) => __awaiter(this, void 0, void 0, function* () {
            try {
                const data = yield userDB.getById(credentials.id);
                return data;
            }
            catch (error) {
                throw new http_errors_1.default.InternalServerError("InternalServerError");
            }
        });
        this.updateById = (id, userObj) => __awaiter(this, void 0, void 0, function* () {
            try {
                const userRef = configs_1.default.db.collection("users").doc(id);
                const doc = yield userRef.get();
                if (!doc.exists) {
                    return null;
                }
                yield userRef.update(Object.assign(Object.assign({}, userObj), { updatedAt: new Date().toISOString() }));
                const updatedDoc = yield userRef.get();
                return updatedDoc.data();
            }
            catch (error) {
                throw new http_errors_1.default.InternalServerError("InternalServerError");
            }
        });
    }
}
exports.default = new UserRepository();
