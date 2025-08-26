import createHttpError from "http-errors";
import { RegisterDTO } from "../../(auth)/_types/auth.dtos";
import userDB from "../../../models/user.model";


export default class AdminUserRepository {
    getAll = async () => {
        try {
            const data = await userDB.getAll()
            return data;
        } catch (error) {
            throw new createHttpError.InternalServerError("InternalServerError");
        }
    }

    create = async (user: Omit<RegisterDTO, "confirmPassword">) => {
        try {
            const data = await userDB.create(user);
            return data;
        } catch (error) {
            throw new createHttpError.InternalServerError("InternalServerError");
        }
    };

    delete = async (id: string) => {
        try {
            const data = await userDB.delete(id)
            return data;
        } catch (error) {
            throw new createHttpError.InternalServerError("InternalServerError");
        }
    }
}
