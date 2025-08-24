import type { NextFunction, Request, Response } from "express";
import createHttpError from "http-errors";
import { LoginDTO } from "../../types/auth.dtos";
import { compare } from "bcrypt";
import userRepository from "../../../../repositories/user.repository";
import jwt from "../../../../libs/jwt";

async function LoginController(req: Request, res: Response, next: NextFunction) {
   try {
      const body: LoginDTO = req.body;
      if (!body || !body.email || !body.password) {
         throw new createHttpError.BadRequest();
      }
      const result = await userRepository.findByEmail({
         email: body.email,
      });
      if (!result) {
         return next(createHttpError.NotFound("User not found"));
      }
      let match = await compare(body.password, result.password);
      if (!match) {
         return next(createHttpError.Unauthorized());
      }
      const accessToken = jwt.createAccessToken({ id: result.id });
      const refreshToken = jwt.createRefreshToken({ id: result.id });
      jwt.setCookie("refreshToken", refreshToken)(res);
      res.status(200).json({
         message: "login successfully",
         data: { accessToken },
         success: true,
      });
   } catch (error) {
      next(error);
   }
}
export default LoginController;
