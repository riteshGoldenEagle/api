import { Router } from "express";
import LoginController from "./controllers/login/login.controller";
import RegisterController from "./controllers/register/register.controller";
import LogoutController from "./controllers/logout/logout.controller";
import RefreshTokenController from "./controllers/refresh-token/refresh-token.controller";
import { AuthMiddleware } from "../../middlewares/auth.middleware";

export default function authModule() {
   const routes = Router();
   routes.post("/login", LoginController);
   routes.post("/register", RegisterController);
   routes.get("/refresh-token", RefreshTokenController);
   routes.get("/logout", AuthMiddleware, LogoutController);
   return routes;
}
