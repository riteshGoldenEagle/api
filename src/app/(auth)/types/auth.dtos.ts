interface LoginDTO {
   email: string;
   password: string;
}

interface RegisterDTO {
   email: string;
   password: string;
   confirmPassword: string;
   createdAt: Date;
}
export type { LoginDTO, RegisterDTO };
