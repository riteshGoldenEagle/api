import type { NextFunction, Request, Response } from "express";
async function LogoutController(req: Request, res: Response, next: NextFunction) {
   try {
      res.cookie("refreshToken", "", { maxAge: 0 });
      res.status(200).json({
         message: "logout successfully",
         data: {},
         success: true,
      });
   } catch (error) {
      next(error);
   }
}
export default LogoutController;
