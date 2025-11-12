"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userEditSchema = void 0;
const joi_1 = __importDefault(require("joi"));
exports.userEditSchema = joi_1.default.object({
    username: joi_1.default.string().optional(),
    firstName: joi_1.default.string().optional(),
    lastName: joi_1.default.string().optional()
});
//# sourceMappingURL=user-edit.schema.js.map