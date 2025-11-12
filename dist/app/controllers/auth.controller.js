"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authController = void 0;
const auth_service_1 = require("../services/auth.service");
const express_1 = require("express");
const router = (0, express_1.Router)();
router.post('/telegram', async (req, res, next) => {
    try {
        const { body } = req;
        const userData = await auth_service_1.authService.auth(body);
        res
            .status(200)
            .cookie('refreshToken', userData.refreshToken, {
            expires: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
            httpOnly: true,
            sameSite: 'none',
            secure: process.env.NODE_ENV === 'production',
            domain: process.env.NODE_ENV === 'production' ? '.celiscope.ru' : undefined
        })
            .json(userData);
    }
    catch (err) {
        next(err);
    }
});
router.post('/refresh', async (req, res, next) => {
    try {
        const { refreshToken } = req.cookies;
        const userData = await auth_service_1.authService.refresh(refreshToken);
        res
            .status(200)
            .cookie('refreshToken', userData.refreshToken, {
            expires: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
            httpOnly: true,
            sameSite: 'none',
            secure: process.env.NODE_ENV === 'production',
            domain: process.env.NODE_ENV === 'production' ? '.celiscope.ru' : undefined
        })
            .json(userData);
    }
    catch (err) {
        next(err);
    }
});
exports.authController = router;
//# sourceMappingURL=auth.controller.js.map