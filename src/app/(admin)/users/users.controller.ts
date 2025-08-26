import createHttpError from 'http-errors';
import { RequestHandler } from "express";
import { genSalt, hash } from 'bcrypt';
import AdminUserRepository from '../_repositories/admin-user.repository';

class AdminUsersController {
    constructor(private adminUserRepository:AdminUserRepository){}
    getAll: RequestHandler = async (req, res, next) => {
        try {
            const users = await this.adminUserRepository.getAll();
            res.status(200).json({
                success: true,
                data: { users },
                message: "Users fetch!"
            });
        } catch (error) {
            next(error);
        }
    }

    inviteUser: RequestHandler = async (req, res, next) => {
        try {
            const body = req.body;
            if (!body?.fullName || !body.email) {
                return next(createHttpError.BadRequest("fullName and email are required"));
            }
            const salt = await genSalt();
            const hashedPassword = await hash("1234", salt);
            await this.adminUserRepository.create({
                email: body.email,
                password: hashedPassword,
            });
            res.status(200).json({
                success: true,
                data: {},
                message: `Invitation sent to ${body.fullName} (${body.email}) successfully!`
            })
        } catch (error) {
            next(error);
        }
    }

    deleteUser: RequestHandler = async (req, res, next) => {
        try {
           const id = req.params.id;
           const data = await this.adminUserRepository.delete(id);
            res.status(200).json({
                success: true,
                data: { id : data.id },
                message: `User delete successfully!`
            })
        } catch (error) {
            next(error);
        }
    }
}
export default new AdminUsersController(new AdminUserRepository())