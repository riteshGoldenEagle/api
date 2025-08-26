import type { NextFunction, Request, Response } from "express";
import createHttpError from "http-errors";
import jwt from "../libs/jwt";

export async function Admin(req: Request, res: Response, next: NextFunction) {
   try {
      if (!req?.user?.role || req?.user?.role !== "ADMIN") {
            return next(createHttpError.Forbidden("You don't have permission"));
      }
    return next();
   } catch (error: any) {
      next(createHttpError.InternalServerError());
   }
}
