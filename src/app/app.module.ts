import { Router } from "express";
import authModule from "./(auth)/auth.module";
import userModule from "./(user)/user.module";
import adminModule from "./(admin)/admin.module";

export default function appModule() {
   const routes = Router();
   routes.use("/auth", authModule());
   routes.use("/user", userModule());
   routes.use("/admin",adminModule());
   return routes;
}
