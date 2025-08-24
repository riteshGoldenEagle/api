import createHttpError from "http-errors";
import type { NextFunction, Request, Response } from "express";
import jwt from "../../../../libs/jwt";

async function RefreshTokenController(req: Request, res: Response, next: NextFunction) {
   try {
      const refreshToken = req.cookies?.refreshToken;
      if (!refreshToken) {
         return next(createHttpError.NotFound("Refresh token not found"));
      }
      const user = await jwt.verifyToken(refreshToken);
      if (!user) {
         return next(createHttpError.NotFound("User not found"));
      }
      const accessToken = jwt.createAccessToken({ id: user.id });
      const newRefreshToken = jwt.createRefreshToken({ id: user.id });
      jwt.setCookie("refreshToken", newRefreshToken)(res);

      res.status(200).json({
         message: "Token refreshed successfully",
         data: { accessToken },
      });
   } catch (error) {
      next(error);
   }
}
export default RefreshTokenController;
