"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = userModule;
const express_1 = require("express");
const profile_controller_1 = __importDefault(require("./controllers/profile/profile.controller"));
const auth_middleware_1 = require("@/middlewares/auth.middleware");
function userModule() {
    const routes = (0, express_1.Router)();
    routes.get("/profile", auth_middleware_1.AuthMiddleware, profile_controller_1.default);
    return routes;
}
