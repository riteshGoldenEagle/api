"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = authModule;
const express_1 = require("express");
const login_controller_1 = __importDefault(require("./controllers/login/login.controller"));
const register_controller_1 = __importDefault(require("./controllers/register/register.controller"));
const auth_middleware_1 = require("@/middlewares/auth.middleware");
const logout_controller_1 = __importDefault(require("./controllers/logout/logout.controller"));
const refresh_token_controller_1 = __importDefault(require("./controllers/refresh-token/refresh-token.controller"));
function authModule() {
    const routes = (0, express_1.Router)();
    routes.post("/login", login_controller_1.default);
    routes.post("/register", register_controller_1.default);
    routes.get("/refresh-token", refresh_token_controller_1.default);
    routes.get("/logout", auth_middleware_1.AuthMiddleware, logout_controller_1.default);
    return routes;
}
