declare class AIService {
    private readonly apiKey;
    private readonly apiBaseUrl;
    private readonly model;
    constructor();
    private stripMarkdownFormatting;
    private sanitizeListLines;
    private chat;
    private chatRaw;
    generateGoalDescription(input: {
        title: string;
        context?: string;
    }): Promise<string>;
    generateTasks(input: {
        title: string;
        context?: string;
        maxItems?: number;
        deadline?: string;
    }): Promise<Array<{
        description: string;
        deadline?: string;
    }>>;
    generateMotivation(input: {
        completed: number;
        total: number;
    }): Promise<string>;
    private condenseWeekly;
    generateWeeklyReport(input: {
        userName?: string;
        goalsSummary: any[];
        completedGoals?: any[];
    }): Promise<string>;
    generateTemplates(): Promise<string[]>;
    generateGoalFromTemplate(input: {
        template: string;
        deadline: string;
        maxItems?: number;
        context?: string;
        shortDescription?: string;
    }): Promise<{
        title: string;
        description: string;
        tasks: Array<{
            description: string;
            deadline?: string;
        }>;
    }>;
    private condenseGoals;
    private tryExtractJson;
    private analyzeHistoryContext;
    chatAboutGoals(input: {
        question: string;
        context?: any;
        history?: Array<{
            role: 'user' | 'assistant';
            content: string;
        }>;
        focus?: string;
    }): Promise<{
        text: string;
        selectedGoalTitle?: string;
    }>;
    generateTriggerMessage(input: {
        type: 'HALF_DONE' | 'TASK_OVERDUE' | 'FIRST_TASK_DONE' | 'GOAL_OVERDUE' | 'GOAL_COMPLETED';
        goalTitle?: string;
        taskTitle?: string;
        totalTasks?: number;
        completedTasks?: number;
        userName?: string;
    }): Promise<string>;
}
export declare const aiService: AIService;
export {};
