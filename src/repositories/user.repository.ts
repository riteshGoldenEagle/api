import createHttpError from "http-errors";
import FirestoreService from "../libs/firebase/database";
import { RegisterDTO } from "../app/(auth)/types/auth.dtos";
import { IUser } from "../app/(user)/types/user.type";
import firebase from "../libs/firebase/configs";

const userDB = new FirestoreService("users");

class UserRepository {
   create = async (user: Omit<RegisterDTO, "confirmPassword">) => {
      try {
         const data = await userDB.create(user);
         return data;
      } catch (error) {
         throw new createHttpError.InternalServerError("InternalServerError");
      }
   };

   findByEmail = async (credentials: { email: string }) => {
      try {
         const data = await userDB.getByField("email", credentials.email);
         return data;
      } catch (error) {
         console.log(error);
         throw new createHttpError.InternalServerError("InternalServerError");
      }
   };

   findById = async (credentials: { id: string }) => {
      try {
         const data = await userDB.getById(credentials.id);
         return data;
      } catch (error) {
         throw new createHttpError.InternalServerError("InternalServerError");
      }
   };

   updateById = async (id: string, userObj: Omit<IUser, "id">) => {
      try {
         const userRef = firebase.db.collection("users").doc(id);
         const doc = await userRef.get();

         if (!doc.exists) {
            return null;
         }

         await userRef.update({
            ...userObj,
            updatedAt: new Date().toISOString(),
         });

         const updatedDoc = await userRef.get();
         return updatedDoc.data();
      } catch (error) {
         throw new createHttpError.InternalServerError("InternalServerError");
      }
   };
}
export default new UserRepository();
