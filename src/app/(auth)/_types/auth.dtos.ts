interface LoginDTO {
   email: string;
   password: string;
}

interface RegisterDTO {
   email: string;
   password: string;
   confirmPassword: string;
}
export type { LoginDTO, RegisterDTO };
