"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authMiddleware = authMiddleware;
const token_service_1 = require("../services/token.service");
const api_error_1 = require("../utils/api-error");
function authMiddleware(req, res, next) {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader)
            throw new api_error_1.ApiError(401, 'Не авторизован');
        const accessToken = authHeader.split(' ')[1];
        if (!accessToken)
            throw new api_error_1.ApiError(401, 'Не авторизован');
        const userData = token_service_1.tokenService.validateAccess(accessToken);
        if (!userData)
            throw new api_error_1.ApiError(401, 'Не авторизован');
        next();
    }
    catch (error) {
        console.log('Auth Middleware - Error:', error);
        return next(new api_error_1.ApiError(401, 'Не авторизован'));
    }
}
//# sourceMappingURL=auth.middleware.js.map