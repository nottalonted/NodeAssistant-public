import 'dotenv/config';
import express from 'express';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './swagger';

import chatRoutes from './routes/chat.route';
import voiceRoutes from './routes/voice.route';

const app = express();
app.use(express.json());

app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.get('/', (_, res) => res.send('Jarvis AI Server running.'));

app.use('/api', chatRoutes);
app.use('/api', voiceRoutes);

export default app;
