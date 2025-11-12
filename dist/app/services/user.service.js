"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userService = void 0;
const s3_1 = require("../lib/s3");
const api_error_1 = require("../utils/api-error");
const prisma_client_1 = require("../../prisma/prisma-client");
class UserService {
    async getUserById(userId) {
        return await prisma_client_1.prisma.user.findUnique({ where: { id: userId } });
    }
    async getUserByInviteCode(inviteCode) {
        const user = await prisma_client_1.prisma.user.findUnique({
            where: { inviteCode: inviteCode }
        });
        if (!user) {
            throw new api_error_1.ApiError(404, 'Пользователь с таким кодом приглашения не найден');
        }
        return user;
    }
    async editUser(userId, data) {
        return await prisma_client_1.prisma.user.update({
            where: { id: userId },
            data
        });
    }
    async editUserPhoto(userId, fileBuffer) {
        const user = await prisma_client_1.prisma.user.findUnique({ where: { id: userId } });
        if (!user) {
            throw new Error('User not found');
        }
        const oldPhotoUrl = user.photoUrl;
        if (oldPhotoUrl) {
            const oldFileName = oldPhotoUrl.split('/').pop();
            if (oldFileName) {
                await (0, s3_1.deleteFile)(oldFileName);
            }
        }
        const fileName = `user-${userId}-${Date.now()}.jpg`;
        const fileUrl = await (0, s3_1.uploadFile)(fileBuffer, fileName);
        return await prisma_client_1.prisma.user.update({
            where: { id: userId },
            data: { photoUrl: fileUrl }
        });
    }
}
exports.userService = new UserService();
//# sourceMappingURL=user.service.js.map