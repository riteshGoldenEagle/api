import createHttpError from "http-errors";
import type { NextFunction, Request, Response } from "express";

async function ProfileController(req: Request, res: Response, next: NextFunction) {
   try {
      res.status(201).json({
         message: "profile successfully created!",
         data: {
            user: req?.user,
         },
         success: true,
      });
   } catch (error) {
      next(createHttpError.InternalServerError());
   }
}

export default ProfileController;
