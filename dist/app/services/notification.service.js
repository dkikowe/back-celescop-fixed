"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notificationService = void 0;
const prisma_client_1 = require("../../prisma/prisma-client");
const telegram_service_1 = require("./telegram.service");
class NotificationService {
    async checkTodaySubGoals(user) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const subGoals = await prisma_client_1.prisma.subGoal.findMany({
            where: {
                deadline: {
                    gte: today,
                    lt: new Date(today.getTime() + 24 * 60 * 60 * 1000)
                },
                isCompleted: false,
                goal: {
                    userId: user.id
                }
            },
            include: {
                goal: {
                    include: {
                        user: true
                    }
                }
            }
        });
        for (const subGoal of subGoals) {
            if (subGoal.goal.user.chatId) {
                await this.sendSubGoalNotification(subGoal.goal.user, subGoal, subGoal.goal, 'today');
            }
        }
    }
    async checkTomorrowSubGoals(user) {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        tomorrow.setHours(0, 0, 0, 0);
        const subGoals = await prisma_client_1.prisma.subGoal.findMany({
            where: {
                deadline: {
                    gte: tomorrow,
                    lt: new Date(tomorrow.getTime() + 24 * 60 * 60 * 1000)
                },
                isCompleted: false,
                goal: {
                    userId: user.id
                }
            },
            include: {
                goal: {
                    include: {
                        user: true
                    }
                }
            }
        });
        for (const subGoal of subGoals) {
            if (subGoal.goal.user.chatId) {
                await this.sendSubGoalNotification(subGoal.goal.user, subGoal, subGoal.goal, 'tomorrow');
            }
        }
    }
    async checkMonthlyDeadlines(user) {
        const now = new Date();
        const oneMonthFromNow = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
        const goals = await prisma_client_1.prisma.goal.findMany({
            where: {
                deadline: {
                    gte: now,
                    lte: oneMonthFromNow
                },
                isCompleted: false,
                userId: user.id
            },
            include: {
                user: true
            }
        });
        for (const goal of goals) {
            if (goal.user.chatId) {
                await this.sendMonthlyDeadlineNotification(goal.user, goal);
            }
        }
    }
    async checkSubGoalDeadlines() {
        const subGoals = await prisma_client_1.prisma.subGoal.findMany({
            where: {
                isCompleted: false,
                deadline: {
                    lte: new Date(Date.now() + 24 * 60 * 60 * 1000)
                }
            },
            include: {
                goal: {
                    include: {
                        user: true
                    }
                }
            }
        });
        for (const subGoal of subGoals) {
            if (subGoal.goal.user.chatId) {
                await telegram_service_1.telegramService.sendMessage(subGoal.goal.user.chatId, `Напоминание: подцель "${subGoal.description}" из цели "${subGoal.goal.title}" должна быть выполнена в течение 24 часов!`);
            }
        }
    }
    async checkSubGoalOverdue() {
        const subGoals = await prisma_client_1.prisma.subGoal.findMany({
            where: {
                isCompleted: false,
                deadline: {
                    lt: new Date()
                }
            },
            include: {
                goal: {
                    include: {
                        user: true
                    }
                }
            }
        });
        for (const subGoal of subGoals) {
            if (subGoal.goal.user.chatId) {
                await telegram_service_1.telegramService.sendMessage(subGoal.goal.user.chatId, `Внимание: подцель "${subGoal.description}" из цели "${subGoal.goal.title}" просрочена!`);
            }
        }
    }
    async sendSubGoalNotification(user, subGoal, goal, when) {
        const message = `📝 <b>Напоминание о задаче</b>\n\n${when === 'today' ? 'Сегодня' : 'Завтра'} нужно выполнить задачу "${subGoal.description}" из цели "${goal.title}"!`;
        await telegram_service_1.telegramService.sendMessage(user.chatId, message);
    }
    async sendMonthlyDeadlineNotification(user, goal) {
        const now = new Date();
        const daysLeft = Math.ceil((goal.deadline.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
        const message = `⏰ <b>Напоминание о дедлайне</b>\n\nДо выполнения цели "${goal.title}" осталось ${daysLeft} дней!`;
        await telegram_service_1.telegramService.sendMessage(user.chatId, message);
    }
}
exports.notificationService = new NotificationService();
//# sourceMappingURL=notification.service.js.map