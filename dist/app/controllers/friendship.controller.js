"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.friendshipController = void 0;
const auth_middleware_1 = require("../middlewares/auth.middleware");
const friendship_service_1 = require("../services/friendship.service");
const token_service_1 = require("../services/token.service");
const api_error_1 = require("../utils/api-error");
const express_1 = require("express");
const router = (0, express_1.Router)();
router.post('/add', auth_middleware_1.authMiddleware, async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader)
            throw new api_error_1.ApiError(401, 'Не авторизован');
        const accessToken = authHeader.split(' ')[1];
        const { id: userId } = token_service_1.tokenService.validateAccess(accessToken);
        const { friendId } = req.body;
        if (!friendId || !userId)
            throw new api_error_1.ApiError(400, 'Friend ID and user ID are required');
        const friendship = await friendship_service_1.friendshipService.createFriendship(userId, friendId);
        res.status(200).json(friendship);
    }
    catch (error) {
        next(error);
    }
});
router.delete('/remove', auth_middleware_1.authMiddleware, async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader)
            throw new api_error_1.ApiError(401, 'Не авторизован');
        const accessToken = authHeader.split(' ')[1];
        const { id: userId } = token_service_1.tokenService.validateAccess(accessToken);
        const { friendId } = req.body;
        if (!friendId || !userId)
            throw new api_error_1.ApiError(400, 'Friend ID and user ID are required');
        await friendship_service_1.friendshipService.removeFriendship(userId, friendId);
        res.status(200).json({});
    }
    catch (error) {
        next(error);
    }
});
router.get('/', auth_middleware_1.authMiddleware, async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader)
            throw new api_error_1.ApiError(401, 'Не авторизован');
        const accessToken = authHeader.split(' ')[1];
        const { id: userId } = token_service_1.tokenService.validateAccess(accessToken);
        const friends = await friendship_service_1.friendshipService.getFriends(userId);
        res.status(200).json(friends);
    }
    catch (err) {
        console.log('Error:', err);
        next(err);
    }
});
exports.friendshipController = router;
//# sourceMappingURL=friendship.controller.js.map