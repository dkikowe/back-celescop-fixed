export declare function buildWeeklyDataForUser(userId: string): Promise<{
    goalsSummary: {
        title: string;
        createdAt: string;
        deadlineAt: string;
        timeLeftDays: number;
        timeLeftHuman: string;
        completed: number;
        total: number;
        completedTasks: {
            description: string;
            dateCompleted: string;
        }[];
        pendingTasks: {
            description: string;
            deadline: string;
        }[];
    }[];
    completedGoals: {
        title: string;
        completedAt: string;
        createdAt: string;
    }[];
}>;
