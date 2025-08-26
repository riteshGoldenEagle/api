import createHttpError from 'http-errors';
import { RequestHandler } from "express";
import { compare, hash } from 'bcrypt';
import userRepository from '../_repositories/user.repository';

const UpdatePasswordController: RequestHandler = async (req, res, next) => {
  try {
    const body = req.body;
    if(!body || !body.oldPassword || !body.newPassword){
        return next(createHttpError.BadRequest("oldPassword , newPassword is required"))
    }
    if (body.oldPassword === body.newPassword) {
       return next(createHttpError.BadRequest("New password cannot be the same as old password"));
    }
   const isMatch = await compare(body.oldPassword,req.user.password);
   if (!isMatch) {
      return next(createHttpError.BadRequest("Old password is incorrect"));
    }
    const hashedNewPassword = await hash(body.newPassword, 10);
    await userRepository.updatePassword(req.user.id,hashedNewPassword);
    res.status(201).json({
      message: "password success updated!",
      data: {},
      success: true,
    });
  } catch (error) {
    next(error);
  }
};

export default UpdatePasswordController;
