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
const jwt_1 = __importDefault(require("@/libs/jwt"));
function RefreshTokenController(req, res, next) {
    return __awaiter(this, void 0, void 0, function* () {
        var _a;
        try {
            const refreshToken = (_a = req.cookies) === null || _a === void 0 ? void 0 : _a.refreshToken;
            if (!refreshToken) {
                return next(http_errors_1.default.NotFound("Refresh token not found"));
            }
            const user = yield jwt_1.default.verifyToken(refreshToken);
            if (!user) {
                return next(http_errors_1.default.NotFound("User not found"));
            }
            const accessToken = jwt_1.default.createAccessToken({ id: user.id });
            const newRefreshToken = jwt_1.default.createRefreshToken({ id: user.id });
            jwt_1.default.setCookie("refreshToken", newRefreshToken)(res);
            res.status(200).json({
                message: "Token refreshed successfully",
                data: { accessToken },
            });
        }
        catch (error) {
            next(error);
        }
    });
}
exports.default = RefreshTokenController;
