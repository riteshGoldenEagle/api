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
const http_errors_1 = __importDefault(require("http-errors"));
const user_repository_1 = __importDefault(require("@/repositories/user.repository"));
const bcrypt_1 = require("bcrypt");
const jwt_1 = __importDefault(require("@/libs/jwt"));
function LoginController(req, res, next) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const body = req.body;
            if (!body || !body.email || !body.password) {
                throw new http_errors_1.default.BadRequest();
            }
            const result = yield user_repository_1.default.findByEmail({
                email: body.email,
            });
            if (!result) {
                return next(http_errors_1.default.NotFound("User not found"));
            }
            let match = yield (0, bcrypt_1.compare)(body.password, result.password);
            if (!match) {
                return next(http_errors_1.default.Unauthorized());
            }
            const accessToken = jwt_1.default.createAccessToken({ id: result.id });
            const refreshToken = jwt_1.default.createRefreshToken({ id: result.id });
            jwt_1.default.setCookie("refreshToken", refreshToken)(res);
            res.status(200).json({
                message: "login successfully",
                data: { accessToken },
                success: true,
            });
        }
        catch (error) {
            next(error);
        }
    });
}
exports.default = LoginController;
