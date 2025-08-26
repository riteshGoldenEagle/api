import { Router } from "express";
import LogoutController from "./logout/logout.controller";
import { Auth } from "../../middlewares/auth.middleware";
import RefreshTokenController from "./refresh-token/refresh-token.controller";
import RegisterController from "./register/register.controller";
import LoginController from "./login/login.controller";

export default function authModule() {
   const routes = Router();
   routes.post("/login", LoginController);
   routes.post("/register", RegisterController);
   routes.get("/refresh-token", RefreshTokenController);
   routes.get("/logout", [Auth], LogoutController);
   return routes;
}
