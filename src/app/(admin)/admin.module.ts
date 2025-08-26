import { Router } from "express";
import adminUsersController from "./users/users.controller";
import { Auth } from "../../middlewares/auth.middleware";
import { Admin } from "../../middlewares/admin.middleware";

export default function adminModule() {
    const routes = Router();
    routes.get("/users",[Auth,Admin], adminUsersController.getAll);
    routes.delete("/users/:id",[Auth,Admin], adminUsersController.deleteUser);
    routes.post("/invite-user",[Auth,Admin], adminUsersController.inviteUser);
    return routes;
}
