import createHttpError from "http-errors";
import type { NextFunction, Request, Response } from "express";
import { genSalt, hash } from "bcrypt";
import { RegisterDTO } from "../_types/auth.dtos";
import AuthRepository from "../_repositories/auth.repository";

const authRepository = new AuthRepository()
async function RegisterController(req: Request, res: Response, next: NextFunction) {
   try {
      const body: RegisterDTO = req.body;
      if (!body.email || !body.password || !body.confirmPassword) {
         return next(createHttpError.BadRequest("email , password , confirmPassword required"));
      }
      if (body.password !== body.confirmPassword) {
         return next(createHttpError.BadRequest("password and confirm password in match!"));
      }
      const user = await authRepository.findByUserEmail(body.email);
      if (user) {
         return next(createHttpError.BadRequest());
      }
      const salt = await genSalt();
      const hashedPassword = await hash(body.password, salt);
      await authRepository.createUser({
         email: body.email,
         password: hashedPassword,
      });
      res.status(201).json({
         message: "Register successfully",
         data: {},
         success: true,
      });
   } catch (error) {
      next(error);
   }
}
export default RegisterController;
