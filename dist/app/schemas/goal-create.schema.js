"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.goalCreateSchema = void 0;
const joi_1 = __importDefault(require("joi"));
exports.goalCreateSchema = joi_1.default.object({
    title: joi_1.default.string().required().min(1).max(100).messages({
        'string.empty': 'Название цели не может быть пустым',
        'string.min': 'Название цели не может быть пустым',
        'string.max': 'Название цели должно содержать не более 100 символов'
    }),
    urgencyLevel: joi_1.default.string()
        .required()
        .valid('LOW', 'AVERAGE', 'HIGH')
        .messages({
        'string.empty': 'Уровень важности не может быть пустым',
        'any.only': 'Уровень важности должен быть LOW, AVERAGE или HIGH'
    }),
    specific: joi_1.default.string().required().min(1).max(250).messages({
        'string.empty': 'Конкретность цели не может быть пустым',
        'string.min': 'Конкретность цели не может быть пустым',
        'string.max': 'Конкретность цели должно содержать не более 250 символов'
    }),
    measurable: joi_1.default.string().required().min(1).max(250).messages({
        'string.empty': 'Измеримость цели не может быть пустым',
        'string.min': 'Измеримость цели не может быть пустым',
        'string.max': 'Измеримость цели должно содержать не более 250 символов'
    }),
    attainable: joi_1.default.string().required().min(1).max(250).messages({
        'string.empty': 'Достижимость цели не может быть пустым',
        'string.min': 'Достижимость цели не может быть пустым',
        'string.max': 'Достижимость цели должно содержать не более 250 символов'
    }),
    relevant: joi_1.default.string().required().min(1).max(250).messages({
        'string.empty': 'Актуальность цели не может быть пустым',
        'string.min': 'Актуальность цели не может быть пустым',
        'string.max': 'Актуальность цели должно содержать не более 250 символов'
    }),
    description: joi_1.default.string().required().min(1).max(1000).messages({
        'string.empty': 'Описание цели не может быть пустым',
        'string.min': 'Описание цели не может быть пустым',
        'string.max': 'Описание цели должно содержать не более 1000 символов'
    }),
    subGoals: joi_1.default.array().items(joi_1.default.object({
        description: joi_1.default.string().required().min(1).max(200).messages({
            'string.empty': 'Описание подцели не может быть пустым',
            'string.min': 'Описание подцели не может быть пустым',
            'string.max': 'Описание подцели должно содержать не более 200 символов'
        }),
        deadline: joi_1.default.date().required().messages({
            'date.empty': 'Срок подцели не может быть пустым',
            'date.base': 'Срок подцели должен быть датой',
            'date.iso': 'Срок подцели должен быть датой в формате ISO'
        })
    })),
    deadline: joi_1.default.string().required().valid('3_MONTHS', '6_MONTHS', '1_YEAR').messages({
        'string.empty': 'Срок не может быть пустым',
        'any.only': 'Срок должен быть 3_MONTHS, 6_MONTHS или 1_YEAR'
    }),
    award: joi_1.default.string().required().min(1).max(250).messages({
        'string.empty': 'Награда не может быть пустой',
        'string.min': 'Награда не может быть пустой',
        'string.max': 'Награда должна содержать не более 250 символов'
    }),
    privacy: joi_1.default.string().required().valid('PRIVATE', 'PUBLIC').messages({
        'string.empty': 'Приватность не может быть пустой',
        'any.only': 'Приватность должна быть PRIVATE или PUBLIC'
    }),
    imageUrl: joi_1.default.string().optional().uri().messages({
        'string.uri': 'URL изображения должен быть валидным'
    })
});
//# sourceMappingURL=goal-create.schema.js.map