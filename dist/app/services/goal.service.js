"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.goalService = void 0;
const get_deadline_1 = require("../utils/get-deadline");
const prisma_client_1 = require("../../prisma/prisma-client");
const s3_1 = require("../lib/s3");
const api_error_1 = require("../utils/api-error");
class GoalService {
    async createGoal(userId, data) {
        const deadline = (0, get_deadline_1.getDeadline)(data.deadline);
        const { subGoals, source, shortDescription, ...dataWithoutSubGoals } = data;
        delete dataWithoutSubGoals.deadline;
        const goal = await prisma_client_1.prisma.goal.create({
            data: { userId, deadline, ...dataWithoutSubGoals }
        });
        if (subGoals) {
            await Promise.all(subGoals.map(subGoal => prisma_client_1.prisma.subGoal.create({
                data: { goalId: goal.id, ...subGoal }
            })));
        }
        return { ...goal, subGoals: subGoals || [] };
    }
    async getGoals(userId) {
        return await prisma_client_1.prisma.goal.findMany({
            where: { userId },
            include: {
                subGoals: {
                    orderBy: {
                        deadline: 'asc'
                    }
                }
            }
        });
    }
    async getFriendGoals(userId) {
        const friendShips = await prisma_client_1.prisma.friendship.findMany({
            where: {
                OR: [{ firstUserId: userId }, { secondUserId: userId }]
            }
        });
        const friendsIds = friendShips.map(friendship => {
            return friendship.firstUserId === userId
                ? friendship.secondUserId
                : friendship.firstUserId;
        });
        const goals = await prisma_client_1.prisma.goal.findMany({
            where: { userId: { in: friendsIds }, privacy: 'PUBLIC' },
            include: {
                subGoals: {
                    orderBy: {
                        deadline: 'asc'
                    }
                }
            }
        });
        return goals;
    }
    async completeGoal(userId, goalId, fileBuffer) {
        const completedImageUrl = await (0, s3_1.uploadFile)(fileBuffer, `goal-${goalId}-${Date.now()}.jpg`);
        const goal = await prisma_client_1.prisma.goal.update({
            where: { id: goalId, userId },
            data: { isCompleted: true, completedAt: new Date(), imageUrl: completedImageUrl },
            include: {
                user: true
            }
        });
        return goal;
    }
    async completeSubGoal(userId, subGoalId) {
        const subGoal = await prisma_client_1.prisma.subGoal.findUnique({
            where: { id: subGoalId },
            include: { goal: true }
        });
        if (!subGoal) {
            throw new api_error_1.ApiError(404, 'Sub-goal not found');
        }
        if (subGoal.goal.userId !== userId) {
            throw new api_error_1.ApiError(403, 'Not authorized to complete this sub-goal');
        }
        return await prisma_client_1.prisma.subGoal.update({
            where: { id: subGoalId },
            data: {
                isCompleted: true,
                completedAt: new Date()
            }
        });
    }
    async uncompleteSubGoal(userId, subGoalId) {
        const subGoal = await prisma_client_1.prisma.subGoal.findUnique({
            where: { id: subGoalId },
            include: { goal: true }
        });
        if (!subGoal) {
            throw new api_error_1.ApiError(404, 'Sub-goal not found');
        }
        if (subGoal.goal.userId !== userId) {
            throw new api_error_1.ApiError(403, 'Not authorized to uncomplete this sub-goal');
        }
        return await prisma_client_1.prisma.subGoal.update({
            where: { id: subGoalId },
            data: {
                isCompleted: false,
                completedAt: null
            }
        });
    }
    async getGoal(userId, goalId) {
        const goal = await prisma_client_1.prisma.goal.findFirst({
            where: {
                id: goalId,
                userId
            },
            include: {
                subGoals: {
                    orderBy: {
                        deadline: 'asc'
                    }
                }
            }
        });
        if (!goal) {
            throw new api_error_1.ApiError(404, 'Цель не найдена');
        }
        return goal;
    }
    async updateGoal(userId, goalId, data) {
        const goal = await prisma_client_1.prisma.goal.findUnique({
            where: { id: goalId },
            include: { subGoals: true }
        });
        if (!goal) {
            throw new api_error_1.ApiError(404, 'Goal not found');
        }
        if (goal.userId !== userId) {
            throw new api_error_1.ApiError(403, 'Not authorized to update this goal');
        }
        if (data.deadline) {
            data.deadline = (0, get_deadline_1.getDeadline)(data.deadline);
        }
        if (!data.privacy) {
            data.privacy = goal.privacy;
        }
        if (data.subGoals) {
            const existingSubGoalsMap = new Map(goal.subGoals.map(subGoal => [subGoal.description, subGoal]));
            await Promise.all(data.subGoals.map(async (subGoal) => {
                const existingSubGoal = existingSubGoalsMap.get(subGoal.description);
                if (existingSubGoal) {
                    return prisma_client_1.prisma.subGoal.update({
                        where: { id: existingSubGoal.id },
                        data: {
                            description: subGoal.description,
                            deadline: subGoal.deadline
                        }
                    });
                }
                else {
                    return prisma_client_1.prisma.subGoal.create({
                        data: {
                            ...subGoal,
                            goalId
                        }
                    });
                }
            }));
            const newSubGoalDescriptions = new Set(data.subGoals.map((sg) => sg.description));
            await prisma_client_1.prisma.subGoal.deleteMany({
                where: {
                    goalId,
                    description: {
                        notIn: Array.from(newSubGoalDescriptions)
                    }
                }
            });
            delete data.subGoals;
        }
        return await prisma_client_1.prisma.goal.update({
            where: { id: goalId },
            data,
            include: {
                subGoals: true
            }
        });
    }
}
exports.goalService = new GoalService();
//# sourceMappingURL=goal.service.js.map