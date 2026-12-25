import { databaseStatus } from '../config/db.js';
import env from '../config/env.js';

export function getHealth(req, res) {
  res.status(200).json({
    status: 'ok',
    service: 'elitepic-api',
    environment: env.nodeEnv,
    database: databaseStatus(),
    mailConfigured: Boolean(env.smtp.host),
    timestamp: new Date().toISOString(),
    uptime: Math.round(process.uptime()),
  });
}

export default { getHealth };
