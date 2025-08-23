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
function RegisterController(req, res, next) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const body = req.body;
            if (!body.email || !body.password || !body.confirmPassword) {
                return next(http_errors_1.default.BadRequest("email , password , confirmPassword required"));
            }
            if (body.password !== body.confirmPassword) {
                return next(http_errors_1.default.BadRequest("password and confirm password in match!"));
            }
            const user = yield user_repository_1.default.findByEmail({ email: body.email });
            if (user) {
                return next(http_errors_1.default.BadRequest());
            }
            const salt = yield (0, bcrypt_1.genSalt)();
            const hashedPassword = yield (0, bcrypt_1.hash)(body.password, salt);
            yield user_repository_1.default.create({
                email: body.email,
                password: hashedPassword,
                createdAt: new Date(),
            });
            res.status(201).json({
                message: "Register successfully",
                data: {},
                success: true,
            });
        }
        catch (error) {
            next(error);
        }
    });
}
exports.default = RegisterController;
