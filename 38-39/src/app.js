import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import config from './config.js';
import errorHandler from './middleware/errorHandler.js';
import authRouter from './routes/auth.js';
import roomsRouter from './routes/rooms.js';
import messagesRouter from './routes/messages.js';
import { swaggerUi, spec } from '../docs/swagger.js';

const app = express();

// Настройка ограничителя запросов (макс. 100 запросов за 15 минут)
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
});

// Middleware безопасности
app.use(helmet());
app.use(cors(config.cors));
app.use(express.json());

// Маршруты API
app.use('/api/auth', limiter, authRouter);      // Аутентификация (с ограничителем)
app.use('/api/rooms', roomsRouter);              // Комнаты
app.use('/api/rooms', messagesRouter);           // Сообщения (вложенные в комнаты)

// Swagger документация
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(spec));

// Глобальный обработчик ошибок
app.use(errorHandler);

export default app;