"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userController = void 0;
const auth_middleware_1 = require("../middlewares/auth.middleware");
const user_edit_schema_1 = require("../schemas/user-edit.schema");
const user_service_1 = require("../services/user.service");
const api_error_1 = require("../utils/api-error");
const express_1 = require("express");
const multer_1 = __importDefault(require("multer"));
const sharp_1 = __importDefault(require("sharp"));
const router = (0, express_1.Router)();
const storage = multer_1.default.memoryStorage();
const upload = (0, multer_1.default)({ storage: storage });
router.put(`/edit/:id`, auth_middleware_1.authMiddleware, async (req, res, next) => {
    try {
        const { body } = req;
        const { value: data, error } = user_edit_schema_1.userEditSchema.validate(body, {
            abortEarly: false
        });
        if (error)
            throw new api_error_1.ApiError(400, error.message);
        const userId = req.params.id;
        const userData = await user_service_1.userService.editUser(userId, data);
        res.status(200).json(userData);
    }
    catch (err) {
        next(err);
    }
});
router.put(`/edit-photo/:id`, auth_middleware_1.authMiddleware, upload.single('image'), async (req, res, next) => {
    try {
        const userId = req.params.id;
        if (!req.file) {
            res.status(400).json({ message: 'No image file uploaded' });
            return;
        }
        const fileBuffer = await (0, sharp_1.default)(req.file.buffer).toFormat('jpg').toBuffer();
        const userData = await user_service_1.userService.editUserPhoto(userId, fileBuffer);
        res.status(200).json(userData);
    }
    catch (err) {
        next(err);
    }
});
router.get(`/:id`, async (req, res, next) => {
    try {
        const userId = req.params.id;
        const userData = await user_service_1.userService.getUserById(userId);
        res.status(200).json(userData);
    }
    catch (err) {
        next(err);
    }
});
router.get(`/by-invite/:inviteCode`, auth_middleware_1.authMiddleware, async (req, res, next) => {
    try {
        const inviteCode = req.params.inviteCode;
        const userData = await user_service_1.userService.getUserByInviteCode(inviteCode);
        res.status(200).json(userData);
    }
    catch (err) {
        next(err);
    }
});
exports.userController = router;
//# sourceMappingURL=user.controller.js.map