"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.weeklyReportStorageService = void 0;
const prisma_client_1 = require("../../prisma/prisma-client");
class WeeklyReportStorageService {
    async saveWeeklyReport(userId, text, weekStart) {
        return await prisma_client_1.prisma.weeklyReport.upsert({
            where: {
                userId_weekStart: {
                    userId,
                    weekStart
                }
            },
            update: {
                text,
                updatedAt: new Date()
            },
            create: {
                userId,
                text,
                weekStart
            }
        });
    }
    async getLatestWeeklyReport(userId) {
        return await prisma_client_1.prisma.weeklyReport.findFirst({
            where: { userId },
            orderBy: { weekStart: 'desc' }
        });
    }
    async getAllWeeklyReports(userId) {
        return await prisma_client_1.prisma.weeklyReport.findMany({
            where: { userId },
            orderBy: { weekStart: 'desc' }
        });
    }
}
exports.weeklyReportStorageService = new WeeklyReportStorageService();
//# sourceMappingURL=weekly-report-storage.service.js.map