"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.goalController = void 0;
const s3_1 = require("../lib/s3");
const auth_middleware_1 = require("../middlewares/auth.middleware");
const goal_create_schema_1 = require("../schemas/goal-create.schema");
const goal_create_from_template_schema_1 = require("../schemas/goal-create-from-template.schema");
const goal_update_schema_1 = require("../schemas/goal-update.schema");
const goal_service_1 = require("../services/goal.service");
const token_service_1 = require("../services/token.service");
const ai_service_1 = require("../services/ai.service");
const api_error_1 = require("../utils/api-error");
const express_1 = require("express");
const multer_1 = __importDefault(require("multer"));
const sharp_1 = __importDefault(require("sharp"));
const heic_convert_1 = __importDefault(require("heic-convert"));
const router = (0, express_1.Router)();
const storage = multer_1.default.memoryStorage();
const upload = (0, multer_1.default)({
    storage: storage,
    limits: {
        fileSize: 15 * 1024 * 1024
    }
});
async function processImageBuffer(fileBuffer, mimetype) {
    let imageBuffer = fileBuffer;
    console.log('Processing image, mimetype:', mimetype, 'size:', fileBuffer.length);
    try {
        const metadata = await (0, sharp_1.default)(fileBuffer).metadata();
        console.log('Sharp metadata:', { format: metadata.format, width: metadata.width, height: metadata.height });
        if (metadata.format === 'heif') {
            console.log('Detected HEIF format, converting to JPEG');
            const converted = await (0, heic_convert_1.default)({
                buffer: fileBuffer,
                format: 'JPEG',
                quality: 0.9
            });
            imageBuffer = Buffer.from(converted);
            console.log('HEIC conversion successful, new size:', imageBuffer.length);
        }
    }
    catch (metadataError) {
        console.log('Sharp metadata failed:', metadataError.message);
        if (mimetype?.includes('heic') || mimetype?.includes('heif') || metadataError.message?.includes('unsupported')) {
            try {
                console.log('Attempting HEIC conversion as fallback');
                const converted = await (0, heic_convert_1.default)({
                    buffer: fileBuffer,
                    format: 'JPEG',
                    quality: 0.9
                });
                imageBuffer = Buffer.from(converted);
                console.log('Fallback HEIC conversion successful, new size:', imageBuffer.length);
            }
            catch (heicError) {
                console.log('HEIC conversion also failed:', heicError.message);
            }
        }
    }
    try {
        const processedBuffer = await (0, sharp_1.default)(imageBuffer)
            .rotate()
            .jpeg({ quality: 90, mozjpeg: true })
            .toBuffer();
        console.log('Sharp processing successful, final size:', processedBuffer.length);
        return processedBuffer;
    }
    catch (sharpError) {
        console.error('Sharp final processing failed:', sharpError);
        throw new api_error_1.ApiError(400, `Не удалось обработать изображение: ${sharpError.message}`);
    }
}
router.post('/create', auth_middleware_1.authMiddleware, upload.single('image'), async (req, res, next) => {
    try {
        if (!req.file) {
            console.log('No file uploaded');
        }
        const { info } = req.body;
        const parsed = JSON.parse(info);
        const isFromTemplate = parsed?.source === 'template';
        const schema = isFromTemplate ? goal_create_from_template_schema_1.goalCreateFromTemplateSchema : goal_create_schema_1.goalCreateSchema;
        const { value: data, error } = schema.validate(parsed, {
            abortEarly: false
        });
        if (error)
            throw new api_error_1.ApiError(400, error.message);
        if (isFromTemplate && data.shortDescription && !data.description) {
            try {
                const aiResult = await ai_service_1.aiService.generateGoalFromTemplate({
                    template: data.title,
                    shortDescription: data.shortDescription,
                    deadline: data.deadline,
                    context: data.shortDescription
                });
                data.description = aiResult.description;
            }
            catch (aiError) {
                console.error('AI generation failed:', aiError);
                data.description = data.shortDescription;
            }
        }
        const token = req.headers.authorization?.split(' ')[1];
        const user = token_service_1.tokenService.validateAccess(token);
        if (req.file) {
            const fileBuffer = await processImageBuffer(req.file.buffer, req.file.mimetype);
            const imageUrl = await (0, s3_1.uploadFile)(fileBuffer, `goal-${Date.now()}.jpg`);
            data.imageUrl = imageUrl;
        }
        else if (!data.imageUrl) {
            data.imageUrl = 'https://celiscope.ru/placeholder-image.jpg';
        }
        const goal = await goal_service_1.goalService.createGoal(user.id, data);
        res.status(200).json(goal);
    }
    catch (err) {
        next(err);
    }
});
router.post('/create-from-template', auth_middleware_1.authMiddleware, upload.single('image'), async (req, res, next) => {
    try {
        if (!req.file) {
            console.log('No file uploaded');
        }
        const { info } = req.body;
        const parsed = JSON.parse(info);
        const { value: data, error } = goal_create_from_template_schema_1.goalCreateFromTemplateSchema.validate(parsed, {
            abortEarly: false,
            allowUnknown: true,
            stripUnknown: true
        });
        if (error)
            throw new api_error_1.ApiError(400, error.message);
        data.urgencyLevel = data.urgencyLevel || 'LOW';
        data.privacy = data.privacy || 'PRIVATE';
        data.specific = data.specific || '-';
        data.measurable = data.measurable || '-';
        data.attainable = data.attainable || '-';
        data.relevant = data.relevant || '-';
        data.award = data.award || '-';
        if (Array.isArray(data.subGoals)) {
            data.subGoals = data.subGoals.map((sg) => ({
                description: sg.description,
                deadline: new Date(sg.deadline)
            }));
        }
        const token = req.headers.authorization?.split(' ')[1];
        const user = token_service_1.tokenService.validateAccess(token);
        if (req.file) {
            const fileBuffer = await processImageBuffer(req.file.buffer, req.file.mimetype);
            const imageUrl = await (0, s3_1.uploadFile)(fileBuffer, `goal-${Date.now()}.jpg`);
            data.imageUrl = imageUrl;
        }
        else if (!data.imageUrl) {
            data.imageUrl = 'https://celiscope.ru/placeholder-image.jpg';
        }
        const goal = await goal_service_1.goalService.createGoal(user.id, data);
        res.status(200).json(goal);
    }
    catch (err) {
        next(err);
    }
});
router.get('/', auth_middleware_1.authMiddleware, async (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        const user = token_service_1.tokenService.validateAccess(token);
        const goal = await goal_service_1.goalService.getGoals(user.id);
        res.status(200).json(goal);
    }
    catch (err) {
        next(err);
    }
});
router.get('/friends', auth_middleware_1.authMiddleware, async (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        const user = token_service_1.tokenService.validateAccess(token);
        const goal = await goal_service_1.goalService.getFriendGoals(user.id);
        res.status(200).json(goal);
    }
    catch (err) {
        next(err);
    }
});
router.post('/:goalId/complete', auth_middleware_1.authMiddleware, upload.single('image'), async (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        const user = token_service_1.tokenService.validateAccess(token);
        const goalId = parseInt(req.params.goalId);
        if (isNaN(goalId)) {
            throw new api_error_1.ApiError(400, 'Invalid goal ID');
        }
        if (!req.file) {
            throw new api_error_1.ApiError(400, 'Необходимо загрузить изображение для закрытия цели');
        }
        const fileBuffer = await processImageBuffer(req.file.buffer, req.file.mimetype);
        const goal = await goal_service_1.goalService.completeGoal(user.id, goalId, fileBuffer);
        res.status(200).json(goal);
    }
    catch (err) {
        next(err);
    }
});
router.post('/sub-goal/:subGoalId/complete', auth_middleware_1.authMiddleware, async (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        const user = token_service_1.tokenService.validateAccess(token);
        const subGoalId = parseInt(req.params.subGoalId);
        if (isNaN(subGoalId)) {
            throw new api_error_1.ApiError(400, 'Invalid sub-goal ID');
        }
        const subGoal = await goal_service_1.goalService.completeSubGoal(user.id, subGoalId);
        res.status(200).json(subGoal);
    }
    catch (err) {
        next(err);
    }
});
router.post('/sub-goal/:subGoalId/uncomplete', auth_middleware_1.authMiddleware, async (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        const user = token_service_1.tokenService.validateAccess(token);
        const subGoalId = parseInt(req.params.subGoalId);
        if (isNaN(subGoalId)) {
            throw new api_error_1.ApiError(400, 'Invalid sub-goal ID');
        }
        const subGoal = await goal_service_1.goalService.uncompleteSubGoal(user.id, subGoalId);
        res.status(200).json(subGoal);
    }
    catch (err) {
        next(err);
    }
});
router.get('/:goalId', auth_middleware_1.authMiddleware, async (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        const user = token_service_1.tokenService.validateAccess(token);
        const goalId = parseInt(req.params.goalId);
        if (isNaN(goalId)) {
            throw new api_error_1.ApiError(400, 'Invalid goal ID');
        }
        const goal = await goal_service_1.goalService.getGoal(user.id, goalId);
        res.status(200).json(goal);
    }
    catch (err) {
        next(err);
    }
});
router.put('/:goalId', auth_middleware_1.authMiddleware, upload.single('image'), async (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        const user = token_service_1.tokenService.validateAccess(token);
        const goalId = parseInt(req.params.goalId);
        if (isNaN(goalId)) {
            throw new api_error_1.ApiError(400, 'Invalid goal ID');
        }
        const { info } = req.body;
        const parsedInfo = JSON.parse(info);
        Object.keys(parsedInfo).forEach(key => {
            if (parsedInfo[key] === '' || parsedInfo[key] === null) {
                delete parsedInfo[key];
            }
        });
        if (parsedInfo.deadline) {
            console.log('Полученное значение deadline:', parsedInfo.deadline);
        }
        const { value: data, error } = goal_update_schema_1.goalUpdateSchema.validate(parsedInfo, {
            abortEarly: false
        });
        if (error)
            throw new api_error_1.ApiError(400, error.message);
        if (req.file) {
            const fileBuffer = await processImageBuffer(req.file.buffer, req.file.mimetype);
            const imageUrl = await (0, s3_1.uploadFile)(fileBuffer, `goal-${Date.now()}.jpg`);
            data.imageUrl = imageUrl;
        }
        const goal = await goal_service_1.goalService.updateGoal(user.id, goalId, data);
        res.status(200).json(goal);
    }
    catch (err) {
        next(err);
    }
});
exports.goalController = router;
//# sourceMappingURL=goal.controller.js.map