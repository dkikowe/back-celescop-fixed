import { User } from '@prisma/client';
declare class NotificationService {
    checkTodaySubGoals(user: User): Promise<void>;
    checkTomorrowSubGoals(user: User): Promise<void>;
    checkMonthlyDeadlines(user: User): Promise<void>;
    checkSubGoalDeadlines(): Promise<void>;
    checkSubGoalOverdue(): Promise<void>;
    private sendSubGoalNotification;
    private sendMonthlyDeadlineNotification;
}
export declare const notificationService: NotificationService;
export {};
