import createHttpError from "http-errors";
import type { NextFunction, Request, Response } from "express";
import { RegisterDTO } from "../../types/auth.dtos";
import { genSalt, hash } from "bcrypt";
import userRepository from "../../../../repositories/user.repository";

async function RegisterController(req: Request, res: Response, next: NextFunction) {
   try {
      const body: RegisterDTO = req.body;
      if (!body.email || !body.password || !body.confirmPassword) {
         return next(createHttpError.BadRequest("email , password , confirmPassword required"));
      }
      if (body.password !== body.confirmPassword) {
         return next(createHttpError.BadRequest("password and confirm password in match!"));
      }
      const user = await userRepository.findByEmail({ email: body.email });
      if (user) {
         return next(createHttpError.BadRequest());
      }
      const salt = await genSalt();
      const hashedPassword = await hash(body.password, salt);
      await userRepository.create({
         email: body.email,
         password: hashedPassword,
         createdAt: new Date(),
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
