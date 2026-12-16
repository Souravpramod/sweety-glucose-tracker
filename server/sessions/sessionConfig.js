
import session from 'express-session';
import connectPgSimple from 'connect-pg-simple';
import pool from '../config/db.js';
import 'dotenv/config';

if (!process.env.SESSION_SECRET) {
  throw new Error('SESSION_SECRET is missing from .env');
}

const PostgreSQLStore = connectPgSimple(session);

const sessionMiddleware = session({
  store: new PostgreSQLStore({
    pool,
    tableName: 'session',
    createTableIfMissing: true,
  }),

  secret: process.env.SESSION_SECRET,

  resave: false,
  saveUninitialized: false,

  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  },
});

export default sessionMiddleware;
