"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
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
const http_errors_1 = __importDefault(require("http-errors"));
const jsonwebtoken = __importStar(require("jsonwebtoken"));
const dotenv_1 = __importDefault(require("dotenv"));
const user_repository_1 = __importDefault(require("@/repositories/user.repository"));
dotenv_1.default.config();
class JWT {
    constructor() {
        this.getExpiryDate = (duration) => {
            const [valueStr, unit] = duration.split("-");
            const value = Number(valueStr);
            if (isNaN(value))
                throw new Error("Invalid duration value");
            const unitMs = {
                d: 24 * 60 * 60 * 1000,
                h: 60 * 60 * 1000,
                m: 60 * 1000,
                s: 1000,
            };
            const ms = unitMs[unit];
            if (!ms)
                throw new Error("Invalid duration unit. Use 'd', 'h', 'm', or 's'.");
            return new Date(Date.now() + value * ms);
        };
        this.createAccessToken = (tokenData) => {
            var _a;
            const [value, unit] = (_a = String(process.env.ACCESS_TOKEN_EXPIRES_IN)) === null || _a === void 0 ? void 0 : _a.split("-");
            const token = jsonwebtoken.sign(tokenData, process.env.JWT_SECRET_KEY, {
                expiresIn: `${value}${unit}`,
            });
            return token;
        };
        this.createRefreshToken = (tokenData) => {
            const expiresIn = String(process.env.REFRESH_TOKEN_EXPIRES_IN).replace("-", "");
            const token = jsonwebtoken.sign(tokenData, process.env.JWT_SECRET_KEY, {
                expiresIn: expiresIn,
            });
            return token;
        };
        this.verifyToken = (token) => __awaiter(this, void 0, void 0, function* () {
            try {
                const verifyUser = jsonwebtoken.verify(token, process.env.JWT_SECRET_KEY);
                const user = yield user_repository_1.default.findById({ id: verifyUser === null || verifyUser === void 0 ? void 0 : verifyUser.id });
                if (!user) {
                    throw http_errors_1.default.Unauthorized("User not found");
                }
                if (user.deviceToken !== (verifyUser === null || verifyUser === void 0 ? void 0 : verifyUser.deviceToken)) {
                    throw http_errors_1.default.Unauthorized("Unauthorized devive");
                }
                return user;
            }
            catch (error) {
                throw error;
            }
        });
        this.setCookie = (name, data) => (res) => {
            res.cookie(name, data, {
                expires: this.getExpiryDate(String(process.env.REFRESH_TOKEN_EXPIRES_IN)),
                httpOnly: true,
                sameSite: "strict",
                secure: process.env.NODE_ENV !== "development",
            });
        };
    }
}
const jwt = new JWT();
exports.default = jwt;
