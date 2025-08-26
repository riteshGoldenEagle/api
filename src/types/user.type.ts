export type IUser = {
   id: string;
   email: string;
   password: string;
   role:"USER"|"ADMIN";
   profile: {
      fullName?: string;
   };
   createdAt: Date;
   updatedAt: Date;
};