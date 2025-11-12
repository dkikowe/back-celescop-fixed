"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDeadline = getDeadline;
function getDeadline(deadline) {
    const now = new Date();
    switch (deadline) {
        case '3_MONTHS':
            return new Date(now.setMonth(now.getMonth() + 3));
        case '6_MONTHS':
            return new Date(now.setMonth(now.getMonth() + 6));
        case '1_YEAR':
            return new Date(now.setFullYear(now.getFullYear() + 1));
        default:
            throw new Error('Invalid deadline option');
    }
}
//# sourceMappingURL=get-deadline.js.map