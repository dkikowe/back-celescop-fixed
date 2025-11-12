"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorMiddleware = errorMiddleware;
const api_error_1 = require("../utils/api-error");
function errorMiddleware(err, req, res, next) {
    try {
        if (res.headersSent) {
            return next(err);
        }
        if (err instanceof api_error_1.ApiError) {
            res.status(err.status).json({ message: err.message });
        }
        console.log(err);
        res.status(500).json({ message: 'Случилась непредвиденная ошибка' });
    }
    catch {
        return next();
    }
}
//# sourceMappingURL=error.middleware.js.map