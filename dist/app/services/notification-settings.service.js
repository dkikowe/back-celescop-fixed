"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notificationSettingsService = void 0;
const prisma_client_1 = require("../../prisma/prisma-client");
class NotificationSettingsService {
    async getSettings(userId) {
        const notificationSettings = await prisma_client_1.prisma.notificationSettings.findUnique({
            where: { userId },
        });
        if (!notificationSettings) {
            return await this.createDefaultSettings(userId);
        }
        return notificationSettings;
    }
    async updateSettings(userId, data) {
        const settings = await this.getSettings(userId);
        if (!settings) {
            await this.createDefaultSettings(userId);
        }
        return await prisma_client_1.prisma.notificationSettings.update({
            where: {
                userId
            },
            data
        });
    }
    async createDefaultSettings(userId) {
        return await prisma_client_1.prisma.notificationSettings.create({
            data: {
                userId,
                todaySubGoalsNotifications: true,
                tomorrowSubGoalNotifications: true,
                monthlyGoalDeadlineNotifications: true,
                customNotifications: true
            }
        });
    }
    async shouldSendTodaySubGoalsNotification(userId) {
        const settings = await this.getSettings(userId);
        return settings.todaySubGoalsNotifications;
    }
    async shouldSendTomorrowSubGoalNotification(userId) {
        const settings = await this.getSettings(userId);
        return settings.tomorrowSubGoalNotifications;
    }
    async shouldSendMonthlyDeadlineNotification(userId) {
        const settings = await this.getSettings(userId);
        return settings.monthlyGoalDeadlineNotifications;
    }
    async shouldSendCustomNotification(userId) {
        const settings = await this.getSettings(userId);
        return settings.customNotifications;
    }
}
exports.notificationSettingsService = new NotificationSettingsService();
//# sourceMappingURL=notification-settings.service.js.map