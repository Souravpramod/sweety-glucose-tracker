
import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import errorMiddleware from './middlewares/errorMiddleware.js';
import sessionMiddleware from './sessions/sessionConfig.js';
import authRoutes from './routes/authRoutes.js';
import readingRoutes from './routes/readingRoutes.js';
import reportRoutes from './routes/reportRoutes.js';
import statisticsRoutes from './routes/statisticsRoutes.js';

const app = express();


app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true,
  })
);


app.use(express.json());

app.use(sessionMiddleware);

app.use('/api/auth',authRoutes);

app.use('/api/readings', readingRoutes);

app.use('/api/reports', reportRoutes);

app.use('/api/statistics', statisticsRoutes);

app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Sweety API is running',
  });
});


app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

app.use(errorMiddleware);

export default app;
