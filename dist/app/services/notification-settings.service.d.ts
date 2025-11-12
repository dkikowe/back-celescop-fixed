import { NotificationSettings } from '@prisma/client';
declare class NotificationSettingsService {
    getSettings(userId: string): Promise<NotificationSettings>;
    updateSettings(userId: string, data: {
        todaySubGoalsNotifications?: boolean;
        tomorrowSubGoalNotifications?: boolean;
        monthlyGoalDeadlineNotifications?: boolean;
        customNotifications?: boolean;
        todaySubGoalsNotificationsTime?: string;
        tomorrowSubGoalNotificationsTime?: string;
        monthlyGoalDeadlineNotificationsTime?: string;
        customNotificationsTime?: string;
    }): Promise<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        todaySubGoalsNotifications: boolean;
        tomorrowSubGoalNotifications: boolean;
        monthlyGoalDeadlineNotifications: boolean;
        customNotifications: boolean;
        todaySubGoalsNotificationsTime: string;
        tomorrowSubGoalNotificationsTime: string;
        monthlyGoalDeadlineNotificationsTime: string;
        customNotificationsTime: string;
    }>;
    private createDefaultSettings;
    shouldSendTodaySubGoalsNotification(userId: string): Promise<boolean>;
    shouldSendTomorrowSubGoalNotification(userId: string): Promise<boolean>;
    shouldSendMonthlyDeadlineNotification(userId: string): Promise<boolean>;
    shouldSendCustomNotification(userId: string): Promise<boolean>;
}
export declare const notificationSettingsService: NotificationSettingsService;
export {};
