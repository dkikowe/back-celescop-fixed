"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_cron_1 = __importDefault(require("node-cron"));
const prisma_client_1 = require("../prisma/prisma-client");
const notification_service_1 = require("./services/notification.service");
const ai_service_1 = require("./services/ai.service");
const weekly_report_service_1 = require("./services/weekly-report.service");
function scheduleNotifications() {
    node_cron_1.default.schedule('0 0 * * *', async () => {
        console.log('Running daily notification scheduler at midnight');
        try {
            const users = await prisma_client_1.prisma.user.findMany({
                include: { notificationSettings: true }
            });
            for (const user of users) {
                await processUserNotifications(user);
            }
        }
        catch (error) {
            console.error('Error in midnight notification scheduler:', error);
        }
    });
}
async function processUserNotifications(user) {
    try {
        if (user.notificationSettings?.todaySubGoalsNotificationsTime) {
            const [hours, minutes] = user.notificationSettings.todaySubGoalsNotificationsTime
                .split(':')
                .map(Number);
            scheduleTimeSpecificNotification(user, hours, minutes, 'today');
        }
        if (user.notificationSettings?.tomorrowSubGoalNotificationsTime) {
            const [hours, minutes] = user.notificationSettings.tomorrowSubGoalNotificationsTime
                .split(':')
                .map(Number);
            scheduleTimeSpecificNotification(user, hours, minutes, 'tomorrow');
        }
        if (user.notificationSettings?.monthlyGoalDeadlineNotificationsTime) {
            const [hours, minutes] = user.notificationSettings.monthlyGoalDeadlineNotificationsTime
                .split(':')
                .map(Number);
            scheduleTimeSpecificNotification(user, hours, minutes, 'monthly');
        }
    }
    catch (error) {
        console.error(`Error processing notifications for user ${user.id}:`, error);
    }
}
function scheduleTimeSpecificNotification(user, hours, minutes, type) {
    const now = new Date();
    const notificationTime = new Date();
    notificationTime.setHours(hours, minutes, 0, 0);
    if (notificationTime <= now) {
        return;
    }
    const delay = notificationTime.getTime() - now.getTime();
    setTimeout(async () => {
        try {
            if (type === 'today') {
                await notification_service_1.notificationService.checkTodaySubGoals(user);
            }
            else if (type === 'tomorrow') {
                await notification_service_1.notificationService.checkTomorrowSubGoals(user);
            }
            else if (type === 'monthly') {
                await notification_service_1.notificationService.checkMonthlyDeadlines(user);
            }
        }
        catch (error) {
            console.error(`Error in notification for ${type}:`, error);
        }
    }, delay);
}
function scheduleWeeklyReports() {
    node_cron_1.default.schedule('0 9 * * SUN', async () => {
        console.log('Running weekly reports save job (SUN 09:00)');
        try {
            const users = await prisma_client_1.prisma.user.findMany({});
            for (const user of users) {
                const data = await (0, weekly_report_service_1.buildWeeklyDataForUser)(user.id);
                const text = await ai_service_1.aiService.generateWeeklyReport({
                    userName: user.firstName || 'Пользователь',
                    goalsSummary: data.goalsSummary,
                    completedGoals: data.completedGoals
                });
                await prisma_client_1.prisma.user.update({ where: { id: user.id }, data: { weekReport: text } });
            }
        }
        catch (error) {
            console.error('Error in weekly reports save job:', error);
        }
    });
}
async function runWeeklyReportsOnceNow() {
    try {
        console.log('Running one-off weekly report generation on startup');
        const users = await prisma_client_1.prisma.user.findMany({});
        for (const user of users) {
            const data = await (0, weekly_report_service_1.buildWeeklyDataForUser)(user.id);
            const text = await ai_service_1.aiService.generateWeeklyReport({
                userName: user.firstName || 'Пользователь',
                goalsSummary: data.goalsSummary,
                completedGoals: data.completedGoals
            });
            await prisma_client_1.prisma.user.update({ where: { id: user.id }, data: { weekReport: text } });
        }
    }
    catch (error) {
        console.error('Error in one-off weekly report generation:', error);
    }
}
scheduleNotifications();
scheduleWeeklyReports();
runWeeklyReportsOnceNow();
//# sourceMappingURL=scheduler.js.map