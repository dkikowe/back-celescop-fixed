"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.goalCreateFromTemplateSchema = void 0;
const joi_1 = __importDefault(require("joi"));
exports.goalCreateFromTemplateSchema = joi_1.default.object({
    source: joi_1.default.string().optional().valid('template', 'manual').messages({
        'any.only': 'Источник должен быть template или manual'
    }),
    title: joi_1.default.string().required().min(1).max(100).messages({
        'string.empty': 'Название цели не может быть пустым',
        'string.min': 'Название цели не может быть пустым',
        'string.max': 'Название цели должно содержать не более 100 символов'
    }),
    shortDescription: joi_1.default.string().optional().min(1).max(200).messages({
        'string.min': 'Краткое описание не может быть пустым',
        'string.max': 'Краткое описание должно содержать не более 200 символов'
    }),
    description: joi_1.default.string().required().min(1).max(2000).messages({
        'string.empty': 'Описание цели не может быть пустым',
        'string.min': 'Описание цели не может быть пустым',
        'string.max': 'Описание цели должно содержать не более 2000 символов'
    }),
    urgencyLevel: joi_1.default.string().valid('LOW', 'AVERAGE', 'HIGH').optional(),
    privacy: joi_1.default.string().valid('PRIVATE', 'PUBLIC').optional(),
    deadline: joi_1.default.string().valid('3_MONTHS', '6_MONTHS', '1_YEAR').required(),
    imageUrl: joi_1.default.string().uri().optional(),
    subGoals: joi_1.default.array()
        .items(joi_1.default.object({
        description: joi_1.default.string().required().min(1).max(250),
        deadline: joi_1.default.date().iso().required()
    }))
        .optional()
});
//# sourceMappingURL=goal-create-from-template.schema.js.map