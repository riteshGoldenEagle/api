import createHttpError from "http-errors";
import { RegisterDTO } from "../../(auth)/_types/auth.dtos";
import userDB from "../../../models/user.model";
import { IUser } from "../../../types/user.type";


class UserRepository {
   findByUserId = async (credentials: { id: string }) => {
      try {
         const data = await userDB.getById(credentials.id);
         return data;
      } catch (error) {
         throw new createHttpError.InternalServerError("InternalServerError");
      }
   };
   
   updateUserProfile = async (id: string, profile: { profile: IUser["profile"] }) => {
      try {
         const data = await userDB.update(id, profile)
         return data;
      } catch (error) {
         throw new createHttpError.InternalServerError("InternalServerError");
      }
   };

   updatePassword = async (id: string, password: string) => {
      try {
         const data = await userDB.update(id, { password })
         return data;
      } catch (error) {
         throw new createHttpError.InternalServerError("InternalServerError");
      }
   };
}
export default new UserRepository();
