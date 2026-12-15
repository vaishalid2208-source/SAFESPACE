import { getDatabaseStatus } from '../config/db.js';
import { env } from '../config/env.js';

export function getHealth(_req, res) {
  const db = getDatabaseStatus();
  res.status(200).json({
    ok: true,
    service: 'safespace-backend',
    environment: env.nodeEnv,
    database: {
      configured: db.configured,
      status: db.status,
      connected: db.connected,
    },
    timestamp: new Date().toISOString(),
  });
}
