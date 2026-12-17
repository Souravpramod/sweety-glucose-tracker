
import express from 'express';
import { requireAuth } from '../middlewares/authMiddleware.js';

import {
  signup,
  login,
  logout,
  getMe
} from '../controllers/authController.js';

import {
  signupValidation,
  loginValidation,
  validateRequest,
} from '../middlewares/authValidation.js';

const authRoutes = express.Router();

authRoutes.post('/signup', signupValidation, validateRequest, signup);
authRoutes.post('/login', loginValidation, validateRequest, login);
authRoutes.post('/logout',requireAuth, logout);
authRoutes.get('/me', requireAuth, getMe);

export default authRoutes;
