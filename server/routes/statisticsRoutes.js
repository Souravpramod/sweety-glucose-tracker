import express from 'express';
import { getStatistics } from '../controllers/statisticsController.js';
import { requireAuth } from '../middlewares/authMiddleware.js';

const statisticsRoutes = express.Router();

statisticsRoutes.get('/', requireAuth, getStatistics);

export default statisticsRoutes;