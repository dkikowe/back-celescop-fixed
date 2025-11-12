declare class WeeklyReportStorageService {
    saveWeeklyReport(userId: string, text: string, weekStart: Date): Promise<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        text: string;
        weekStart: Date;
    }>;
    getLatestWeeklyReport(userId: string): Promise<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        text: string;
        weekStart: Date;
    }>;
    getAllWeeklyReports(userId: string): Promise<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        text: string;
        weekStart: Date;
    }[]>;
}
export declare const weeklyReportStorageService: WeeklyReportStorageService;
export {};
