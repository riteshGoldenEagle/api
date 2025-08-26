import { NextFunction, Request, Response } from "express";
import createHttpError from "http-errors";

async function SessionController(req: Request, res: Response, next: NextFunction) {
  try {
    const {password ,...user} = req?.user;
     res.status(200).json({
         message: "profile successfully created!",
         data: {
            user,
         },
         success: true,
      });
  } catch (error) {
    next(createHttpError.InternalServerError());
  }
}
export default SessionController;
