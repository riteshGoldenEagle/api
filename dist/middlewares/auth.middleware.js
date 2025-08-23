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
exports.AuthMiddleware = AuthMiddleware;
const jwt_1 = __importDefault(require("@/libs/jwt"));
const http_errors_1 = __importDefault(require("http-errors"));
function AuthMiddleware(req, res, next) {
    return __awaiter(this, void 0, void 0, function* () {
        var _a, _b, _c;
        try {
            const accessToken = ((_a = req === null || req === void 0 ? void 0 : req.cookies) === null || _a === void 0 ? void 0 : _a.accessToken) || //
                ((_b = req.headers["authorization"]) === null || _b === void 0 ? void 0 : _b.split("Bearer ")[1]) ||
                ((_c = req.headers["authorization"]) === null || _c === void 0 ? void 0 : _c.split("bearer ")[1]);
            if (!accessToken) {
                return next(http_errors_1.default.Unauthorized("your unauthorized"));
            }
            const user = yield jwt_1.default.verifyToken(accessToken);
            req.user = user;
            return next();
        }
        catch (error) {
            if (error.name === "TokenExpiredError") {
                return next(http_errors_1.default.Forbidden("Token expired"));
            }
            if (error.name === "JsonWebTokenError") {
                return next(http_errors_1.default.Unauthorized("Invalid token"));
            }
            next(http_errors_1.default.InternalServerError());
        }
    });
}
