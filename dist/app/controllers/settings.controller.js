"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.settingsController = void 0;
const notification_settings_service_1 = require("../services/notification-settings.service");
const auth_middleware_1 = require("../middlewares/auth.middleware");
const token_service_1 = require("../services/token.service");
const express_1 = require("express");
const joi_1 = __importDefault(require("joi"));
const router = (0, express_1.Router)();
const settingsSchema = joi_1.default.object({
    todaySubGoalsNotifications: joi_1.default.boolean(),
    tomorrowSubGoalNotifications: joi_1.default.boolean(),
    monthlyGoalDeadlineNotifications: joi_1.default.boolean(),
    customNotifications: joi_1.default.boolean(),
    todaySubGoalsNotificationsTime: joi_1.default.string().pattern(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/),
    tomorrowSubGoalNotificationsTime: joi_1.default.string().pattern(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/),
    monthlyGoalDeadlineNotificationsTime: joi_1.default.string().pattern(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/),
    customNotificationsTime: joi_1.default.string().pattern(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
}).unknown(true);
router.get('/', auth_middleware_1.authMiddleware, async (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        const user = token_service_1.tokenService.validateAccess(token);
        const settings = await notification_settings_service_1.notificationSettingsService.getSettings(user.id);
        res.status(200).json(settings);
    }
    catch (err) {
        next(err);
    }
});
router.put('/edit', auth_middleware_1.authMiddleware, async (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        const user = token_service_1.tokenService.validateAccess(token);
        const { error, value } = settingsSchema.validate(req.body);
        if (error) {
            throw new Error(error.message);
        }
        const settings = await notification_settings_service_1.notificationSettingsService.updateSettings(user.id, value);
        res.status(200).json(settings);
    }
    catch (err) {
        next(err);
    }
});
exports.settingsController = router;
//# sourceMappingURL=settings.controller.js.map