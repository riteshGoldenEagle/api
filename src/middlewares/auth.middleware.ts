import type { NextFunction, Request, Response } from "express";
import createHttpError from "http-errors";
import jwt from "../libs/jwt";

export async function AuthMiddleware(req: Request, res: Response, next: NextFunction) {
   try {
      const accessToken =
         req?.cookies?.accessToken || //
         req.headers["authorization"]?.split("Bearer ")[1] ||
         req.headers["authorization"]?.split("bearer ")[1];
      if (!accessToken) {
         return next(createHttpError.Unauthorized("your unauthorized"));
      }
      const user = await jwt.verifyToken(accessToken);
      req.user = user;
      return next();
   } catch (error: any) {
      if (error.name === "TokenExpiredError") {
         return next(createHttpError.Forbidden("Token expired"));
      }
      if (error.name === "JsonWebTokenError") {
         return next(createHttpError.Unauthorized("Invalid token"));
      }
      next(createHttpError.InternalServerError());
   }
}
