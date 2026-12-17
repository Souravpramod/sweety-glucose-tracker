
import express from 'express';
import { getReports } from '../controllers/reportController.js';
import { requireAuth } from '../middlewares/authMiddleware.js';

const reportRoutes  = express.Router();

reportRoutes .use(requireAuth);

reportRoutes .get('/', getReports);

export default reportRoutes ;
