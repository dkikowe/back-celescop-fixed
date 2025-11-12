"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const helmet_1 = __importDefault(require("helmet"));
const cors_1 = __importDefault(require("cors"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const auth_controller_1 = require("./controllers/auth.controller");
const user_controller_1 = require("./controllers/user.controller");
const goal_controller_1 = require("./controllers/goal.controller");
const friendship_controller_1 = require("./controllers/friendship.controller");
const settings_controller_1 = require("./controllers/settings.controller");
const error_middleware_1 = require("./middlewares/error.middleware");
const ai_controller_1 = require("./controllers/ai.controller");
require("./scheduler");
dotenv_1.default.config();
const app = (0, express_1.default)();
const port = process.env.PORT || 4000;
app.use((0, helmet_1.default)());
app.use(express_1.default.json({ limit: '50mb' }));
app.use(express_1.default.urlencoded({ extended: true, limit: '50mb' }));
app.use((0, cookie_parser_1.default)());
app.set('trust proxy', 1);
app.use((0, cors_1.default)({
    origin: [
        'https://celiscope.ru',
        'https://www.celiscope.ru',
        'https://api.celiscope.ru',
        'http://localhost:5173'
    ],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.options('*', (0, cors_1.default)());
app.use('/api/auth', auth_controller_1.authController);
app.use('/api/user', user_controller_1.userController);
app.use('/api/goal', goal_controller_1.goalController);
app.use('/api/friendship', friendship_controller_1.friendshipController);
app.use('/api/settings', settings_controller_1.settingsController);
app.use('/api/ai', ai_controller_1.aiController);
app.use(error_middleware_1.errorMiddleware);
app.listen(port, () => {
    console.log(`Tseleskop Server listening on port ${port}`);
});
//# sourceMappingURL=server.js.map