"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = appModule;
const express_1 = require("express");
const auth_module_1 = __importDefault(require("./(auth)/auth.module"));
const user_module_1 = __importDefault(require("./(user)/user.module"));
function appModule() {
    const routes = (0, express_1.Router)();
    routes.use("/auth", (0, auth_module_1.default)());
    routes.use("/user", (0, user_module_1.default)());
    return routes;
}
