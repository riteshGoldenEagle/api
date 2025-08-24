import { Router } from "express";
import ProfileController from "./controllers/profile/profile.controller";
import { AuthMiddleware } from "../../middlewares/auth.middleware";

export default function userModule() {
   const routes = Router();
   routes.get("/profile", AuthMiddleware, ProfileController);
   return routes;
}
