
import express from 'express';

import {
    createReading,
    getAllReadings,
    getSingleReading,
    updateReading,
    removeReading,
} from '../controllers/readingController.js';

import { requireAuth } from '../middlewares/authMiddleware.js';

const readingRoutes  = express.Router();


readingRoutes .use(requireAuth);

readingRoutes .post('/', createReading);
readingRoutes .get('/', getAllReadings);
readingRoutes .get('/:id', getSingleReading);
readingRoutes .put('/:id', updateReading);
readingRoutes .delete('/:id', removeReading);

export default readingRoutes ;
