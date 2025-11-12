"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.tokenService = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const prisma_client_1 = require("../../prisma/prisma-client");
class TokenService {
    generateTokens(payload) {
        const accessToken = jsonwebtoken_1.default.sign(payload, process.env.ACCESS_SECRET, {
            expiresIn: '30m'
        });
        const refreshToken = jsonwebtoken_1.default.sign(payload, process.env.REFRESH_SECRET, {
            expiresIn: '30d'
        });
        return { accessToken, refreshToken };
    }
    async saveRefresh(token, userId) {
        const candidate = await prisma_client_1.prisma.refreshToken.findUnique({
            where: { userId }
        });
        if (candidate) {
            await prisma_client_1.prisma.refreshToken.update({
                where: { userId },
                data: { token }
            });
        }
        else {
            await prisma_client_1.prisma.refreshToken.create({ data: { token, userId } });
        }
    }
    async removeRefresh(refreshToken) {
        await prisma_client_1.prisma.refreshToken.delete({ where: { token: refreshToken } });
    }
    async findRefresh(refreshToken) {
        return await prisma_client_1.prisma.refreshToken.findUnique({ where: { token: refreshToken } });
    }
    validateRefresh(refreshToken) {
        try {
            return jsonwebtoken_1.default.verify(refreshToken, process.env.REFRESH_SECRET);
        }
        catch {
            return null;
        }
    }
    validateAccess(accessToken) {
        try {
            return jsonwebtoken_1.default.verify(accessToken, process.env.ACCESS_SECRET);
        }
        catch {
            return null;
        }
    }
}
exports.tokenService = new TokenService();
//# sourceMappingURL=token.service.js.map