import createHttpError from "http-errors";
import userDB from "../../../models/user.model";
import { RegisterDTO } from "../_types/auth.dtos";

export default class AuthRepository {
    findByUserEmail = async (email: string) => {
        try {
            const data = await userDB.getByField("email", email);
            return data;
        } catch (error) {
            console.log(error);
            throw new createHttpError.InternalServerError("InternalServerError");
        }
    };

    createUser = async (user: Omit<RegisterDTO,"confirmPassword">) => {
        try {
            const data = await userDB.create(user)
            return data;
        } catch (error) {
            throw new createHttpError.InternalServerError("InternalServerError");
        }
    };
}