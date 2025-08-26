import FirestoreService from "../libs/firebase/database";

const userDB = new FirestoreService("users");
export default userDB;