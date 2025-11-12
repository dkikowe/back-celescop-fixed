"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authService = void 0;
const user_dto_1 = require("../dtos/user.dto");
const api_error_1 = require("../utils/api-error");
const prisma_client_1 = require("../../prisma/prisma-client");
const token_service_1 = require("./token.service");
class AuthService {
    async auth(data) {
        const candidate = await prisma_client_1.prisma.user.findUnique({
            where: { id: data.initData.user.id.toString() }
        });
        let user;
        if (candidate) {
            if (!candidate.chatId) {
                user = await prisma_client_1.prisma.user.update({
                    where: { id: candidate.id },
                    data: { chatId: data.initData.user.id.toString() }
                });
            }
            else {
                user = candidate;
            }
        }
        else {
            user = await prisma_client_1.prisma.user.create({
                data: {
                    id: data.initData.user.id.toString(),
                    firstName: data.initData.user.first_name,
                    lastName: data.initData.user.last_name,
                    username: data.initData.user.username,
                    photoUrl: data.initData.user.photo_url,
                    inviteCode: `invite_${data.initData.user.id.toString()}`,
                    chatId: data.initData.user.id.toString()
                }
            });
        }
        const userSafe = new user_dto_1.UserDto(user);
        const { accessToken, refreshToken } = token_service_1.tokenService.generateTokens({
            ...userSafe
        });
        await token_service_1.tokenService.saveRefresh(refreshToken, user.id);
        return { accessToken, refreshToken, user: userSafe };
    }
    async refresh(refreshToken) {
        if (!refreshToken || !refreshToken.length)
            throw new api_error_1.ApiError(401, 'Unauthorized');
        const userData = token_service_1.tokenService.validateRefresh(refreshToken);
        const tokenFromDb = await token_service_1.tokenService.findRefresh(refreshToken);
        if (!userData || !tokenFromDb)
            throw new api_error_1.ApiError(401, 'Unauthorized');
        const user = await prisma_client_1.prisma.user.findUnique({
            where: { id: userData.id }
        });
        const userSafe = new user_dto_1.UserDto(user);
        const tokens = token_service_1.tokenService.generateTokens({
            ...userSafe
        });
        await token_service_1.tokenService.saveRefresh(tokens.refreshToken, userSafe.id);
        return { ...tokens, user: userSafe };
    }
}
exports.authService = new AuthService();
//# sourceMappingURL=auth.service.js.map