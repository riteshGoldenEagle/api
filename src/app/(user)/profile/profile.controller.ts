import type { RequestHandler } from "express";
import { ProfileDTO } from "../_types/profile.dto";
import userRepository from "../_repositories/user.repository";

export const ProfileController: RequestHandler = async (req, res, next) => {
  try {
    const body: ProfileDTO = req.body;
    const result = await userRepository.updateUserProfile(req.user?.id, {
      profile: {
        fullName: body.fullName,
      },
    });
    res.status(201).json({
      message: "Register successfully",
      data: { result },
      success: true,
    });
  } catch (error) {
    next(error);
  }
};
