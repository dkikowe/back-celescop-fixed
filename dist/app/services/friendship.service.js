"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.friendshipService = void 0;
const user_dto_1 = require("../dtos/user.dto");
const api_error_1 = require("../utils/api-error");
const prisma_client_1 = require("../../prisma/prisma-client");
class FriendshipService {
    async createFriendship(userId, friendId) {
        if (userId === friendId)
            throw new api_error_1.ApiError(400, 'Нельзя добавить самого себя в друзья');
        const candidate = await prisma_client_1.prisma.friendship.findFirst({
            where: {
                OR: [
                    { firstUserId: userId, secondUserId: friendId },
                    { firstUserId: friendId, secondUserId: userId }
                ]
            }
        });
        if (candidate) {
            throw new api_error_1.ApiError(400, 'Дружба уже существует');
        }
        const friendship = await prisma_client_1.prisma.friendship.create({
            data: { firstUserId: userId, secondUserId: friendId }
        });
        return friendship;
    }
    async removeFriendship(userId, friendId) {
        const friendship = await prisma_client_1.prisma.friendship.findFirst({
            where: {
                OR: [
                    { firstUserId: userId, secondUserId: friendId },
                    { firstUserId: friendId, secondUserId: userId }
                ]
            }
        });
        if (!friendship) {
            throw new api_error_1.ApiError(404, 'Дружба не найдена');
        }
        await prisma_client_1.prisma.friendship.delete({
            where: {
                firstUserId_secondUserId: {
                    firstUserId: friendship.firstUserId,
                    secondUserId: friendship.secondUserId
                }
            }
        });
        return friendship;
    }
    async getFriends(userId) {
        const friendShips = await prisma_client_1.prisma.friendship.findMany({
            where: {
                OR: [{ firstUserId: userId }, { secondUserId: userId }]
            }
        });
        const friendsIds = friendShips.map(friendship => {
            return friendship.firstUserId === userId
                ? friendship.secondUserId
                : friendship.firstUserId;
        });
        const friends = await prisma_client_1.prisma.user.findMany({
            where: {
                id: { in: friendsIds }
            }
        });
        const friendsDto = friends.map(friend => new user_dto_1.UserDto(friend));
        return friendsDto;
    }
}
exports.friendshipService = new FriendshipService();
//# sourceMappingURL=friendship.service.js.map