
import 'dotenv/config';

import app from './app.js';
import pool from './config/db.js';

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
  
    await pool.query('SELECT NOW()');

    console.log('Successfully connected to Neon PostgreSQL');

    const server = app.listen(PORT, () => {
      console.log(`Sweety server running on port ${PORT}`);
    });


    async function shutdown() {
      console.log('Shutting down server...');

      server.close(async () => {
        await pool.end();
        console.log('Database connections closed');
        process.exit(0);
      });
    }

    process.on('SIGINT', shutdown);
    process.on('SIGTERM', shutdown);

  } catch (error) {
    console.error('Failed to start server:', error.message);
    await pool.end();
    process.exit(1);
  }
}

startServer();
