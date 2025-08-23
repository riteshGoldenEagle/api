import { Router } from "express";
import authModule from "./(auth)/auth.module";
import userModule from "./(user)/user.module";

export default function appModule() {
   const routes = Router();
   routes.use("/auth", authModule());
   routes.use("/user", userModule());
   return routes;
}
