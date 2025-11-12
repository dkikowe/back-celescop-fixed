"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.aiController = void 0;
const express_1 = require("express");
const ai_service_1 = require("../services/ai.service");
const prisma_client_1 = require("../../prisma/prisma-client");
const auth_middleware_1 = require("../middlewares/auth.middleware");
const token_service_1 = require("../services/token.service");
const weekly_report_service_1 = require("../services/weekly-report.service");
const telegram_service_1 = require("../services/telegram.service");
const router = (0, express_1.Router)();
router.post('/goal/description', async (req, res, next) => {
    try {
        const { title, context } = req.body || {};
        const text = await ai_service_1.aiService.generateGoalDescription({ title, context });
        res.status(200).json({ text });
    }
    catch (err) {
        next(err);
    }
});
router.post('/goal/tasks', async (req, res, next) => {
    try {
        const { title, context, maxItems, deadline } = req.body || {};
        const tasks = await ai_service_1.aiService.generateTasks({ title, context, maxItems, deadline });
        res.status(200).json({ tasks });
    }
    catch (err) {
        next(err);
    }
});
router.post('/goal/motivation', async (req, res, next) => {
    try {
        const { completed, total } = req.body || {};
        const text = await ai_service_1.aiService.generateMotivation({ completed, total });
        res.status(200).json({ text });
    }
    catch (err) {
        next(err);
    }
});
router.post('/goal/weekly-report', async (req, res, next) => {
    try {
        const { userName, goalsSummary, completedGoals } = req.body || {};
        const text = await ai_service_1.aiService.generateWeeklyReport({ userName, goalsSummary, completedGoals });
        res.status(200).json({ text });
    }
    catch (err) {
        next(err);
    }
});
router.get('/goal/weekly-report/from-db', auth_middleware_1.authMiddleware, async (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        const user = token_service_1.tokenService.validateAccess(token);
        const data = await (0, weekly_report_service_1.buildWeeklyDataForUser)(user.id);
        const text = await ai_service_1.aiService.generateWeeklyReport({ userName: user.firstName, goalsSummary: data.goalsSummary, completedGoals: data.completedGoals });
        res.status(200).json({ text, goalsSummary: data.goalsSummary, completedGoals: data.completedGoals });
    }
    catch (err) {
        next(err);
    }
});
router.get('/goal/weekly-report', auth_middleware_1.authMiddleware, async (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        const user = token_service_1.tokenService.validateAccess(token);
        const existing = await prisma_client_1.prisma.user.findUnique({ where: { id: user.id } });
        if (existing?.weekReport) {
            res.status(200).json({ text: existing.weekReport });
            return;
        }
        const data = await (0, weekly_report_service_1.buildWeeklyDataForUser)(user.id);
        const text = await ai_service_1.aiService.generateWeeklyReport({ userName: user.firstName || 'Пользователь', goalsSummary: data.goalsSummary, completedGoals: data.completedGoals });
        await prisma_client_1.prisma.user.update({ where: { id: user.id }, data: { weekReport: text } });
        res.status(200).json({ text });
    }
    catch (err) {
        next(err);
    }
});
router.get('/goal/templates', async (_req, res, next) => {
    try {
        const templates = await ai_service_1.aiService.generateTemplates();
        res.status(200).json({ templates });
    }
    catch (err) {
        next(err);
    }
});
router.post('/goal/from-template', async (req, res, next) => {
    try {
        const { template, deadline, maxItems, context, shortDescription } = req.body || {};
        const result = await ai_service_1.aiService.generateGoalFromTemplate({ template, deadline, maxItems, context, shortDescription });
        res.status(200).json(result);
    }
    catch (err) {
        next(err);
    }
});
router.post('/goal/chat', async (req, res, next) => {
    try {
        const { question, context, history, focus } = req.body || {};
        const result = await ai_service_1.aiService.chatAboutGoals({ question, context, history, focus });
        res.status(200).json(result);
    }
    catch (err) {
        next(err);
    }
});
router.post('/goal/trigger-message', auth_middleware_1.authMiddleware, async (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        const user = token_service_1.tokenService.validateAccess(token);
        const { type, goalTitle, taskTitle, totalTasks, completedTasks } = req.body || {};
        const text = await ai_service_1.aiService.generateTriggerMessage({
            type,
            goalTitle,
            taskTitle,
            totalTasks,
            completedTasks,
            userName: user?.firstName
        });
        let sent = false;
        if (user?.chatId) {
            await telegram_service_1.telegramService.sendMessage(user.chatId, text);
            sent = true;
        }
        res.status(200).json({ text, sent });
    }
    catch (err) {
        next(err);
    }
});
exports.aiController = router;
//# sourceMappingURL=ai.controller.js.map