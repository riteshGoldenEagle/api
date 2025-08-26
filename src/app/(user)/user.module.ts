import { Router } from "express";
import { ProfileController } from "./profile/profile.controller";
import { Auth } from "../../middlewares/auth.middleware";
import SessionController from "./session/session.controller";
import UpdatePasswordController from "./update-password/update-password.controller";

export default function userModule() {
  const routes = Router();
  routes.get("/session", [Auth], SessionController);
  routes.put("/update-profile",[Auth], ProfileController);
  routes.put("/update-password",[Auth], UpdatePasswordController);
  return routes;
}
