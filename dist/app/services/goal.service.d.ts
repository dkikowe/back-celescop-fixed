import { SubGoal } from '@prisma/client';
declare class GoalService {
    createGoal(userId: string, data: {
        title: string;
        urgencyLevel: 'LOW' | 'AVERAGE' | 'HIGH';
        specific: string;
        measurable: string;
        attainable: string;
        award: string;
        description: string;
        relevant: string;
        privacy: 'PRIVATE' | 'PUBLIC';
        deadline: '3_MONTHS' | '6_MONTHS' | '1_YEAR';
        imageUrl?: string;
        subGoals?: {
            description: string;
            deadline: Date;
        }[];
        source?: string;
        shortDescription?: string;
    }): Promise<{
        subGoals: {
            description: string;
            deadline: Date;
        }[];
        title: string;
        deadline: Date;
        id: number;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        urgencyLevel: import(".prisma/client").$Enums.URGENCY_LEVEL;
        specific: string;
        measurable: string;
        attainable: string;
        relevant: string;
        description: string;
        award: string;
        imageUrl: string | null;
        privacy: import(".prisma/client").$Enums.PRIVACY;
        isCompleted: boolean;
        completedAt: Date | null;
    }>;
    getGoals(userId: string): Promise<({
        subGoals: {
            deadline: Date;
            id: number;
            createdAt: Date;
            updatedAt: Date;
            description: string;
            isCompleted: boolean;
            completedAt: Date | null;
            goalId: number;
        }[];
    } & {
        title: string;
        deadline: Date;
        id: number;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        urgencyLevel: import(".prisma/client").$Enums.URGENCY_LEVEL;
        specific: string;
        measurable: string;
        attainable: string;
        relevant: string;
        description: string;
        award: string;
        imageUrl: string | null;
        privacy: import(".prisma/client").$Enums.PRIVACY;
        isCompleted: boolean;
        completedAt: Date | null;
    })[]>;
    getFriendGoals(userId: string): Promise<({
        subGoals: {
            deadline: Date;
            id: number;
            createdAt: Date;
            updatedAt: Date;
            description: string;
            isCompleted: boolean;
            completedAt: Date | null;
            goalId: number;
        }[];
    } & {
        title: string;
        deadline: Date;
        id: number;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        urgencyLevel: import(".prisma/client").$Enums.URGENCY_LEVEL;
        specific: string;
        measurable: string;
        attainable: string;
        relevant: string;
        description: string;
        award: string;
        imageUrl: string | null;
        privacy: import(".prisma/client").$Enums.PRIVACY;
        isCompleted: boolean;
        completedAt: Date | null;
    })[]>;
    completeGoal(userId: string, goalId: number, fileBuffer: Buffer): Promise<{
        user: {
            id: string;
            firstName: string;
            lastName: string;
            username: string;
            photoUrl: string;
            inviteCode: string;
            chatId: string | null;
            weekReport: string | null;
            createdAt: Date;
            updatedAt: Date;
        };
    } & {
        title: string;
        deadline: Date;
        id: number;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        urgencyLevel: import(".prisma/client").$Enums.URGENCY_LEVEL;
        specific: string;
        measurable: string;
        attainable: string;
        relevant: string;
        description: string;
        award: string;
        imageUrl: string | null;
        privacy: import(".prisma/client").$Enums.PRIVACY;
        isCompleted: boolean;
        completedAt: Date | null;
    }>;
    completeSubGoal(userId: string, subGoalId: number): Promise<SubGoal>;
    uncompleteSubGoal(userId: string, subGoalId: number): Promise<{
        deadline: Date;
        id: number;
        createdAt: Date;
        updatedAt: Date;
        description: string;
        isCompleted: boolean;
        completedAt: Date | null;
        goalId: number;
    }>;
    getGoal(userId: string, goalId: number): Promise<{
        subGoals: {
            deadline: Date;
            id: number;
            createdAt: Date;
            updatedAt: Date;
            description: string;
            isCompleted: boolean;
            completedAt: Date | null;
            goalId: number;
        }[];
    } & {
        title: string;
        deadline: Date;
        id: number;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        urgencyLevel: import(".prisma/client").$Enums.URGENCY_LEVEL;
        specific: string;
        measurable: string;
        attainable: string;
        relevant: string;
        description: string;
        award: string;
        imageUrl: string | null;
        privacy: import(".prisma/client").$Enums.PRIVACY;
        isCompleted: boolean;
        completedAt: Date | null;
    }>;
    updateGoal(userId: string, goalId: number, data: any): Promise<{
        subGoals: {
            deadline: Date;
            id: number;
            createdAt: Date;
            updatedAt: Date;
            description: string;
            isCompleted: boolean;
            completedAt: Date | null;
            goalId: number;
        }[];
    } & {
        title: string;
        deadline: Date;
        id: number;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        urgencyLevel: import(".prisma/client").$Enums.URGENCY_LEVEL;
        specific: string;
        measurable: string;
        attainable: string;
        relevant: string;
        description: string;
        award: string;
        imageUrl: string | null;
        privacy: import(".prisma/client").$Enums.PRIVACY;
        isCompleted: boolean;
        completedAt: Date | null;
    }>;
}
export declare const goalService: GoalService;
export {};
