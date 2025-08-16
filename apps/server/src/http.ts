import express from 'express';
import cors from 'cors';
import healthRoute from './routes/health';
import leaderboardRoute from './routes/leaderboard';
import roomsRoute from './routes/rooms';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/health', healthRoute);
app.use('/leaderboard', leaderboardRoute);
app.use('/rooms', roomsRoute);

export default app;
