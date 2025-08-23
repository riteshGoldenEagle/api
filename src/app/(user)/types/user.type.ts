export type IUser = {
   id: string;
   email: string;
   password: string;
   profile?: {
      fullName: string;
   };
   createdAt: Date;
   updatedAt: Date;
};
