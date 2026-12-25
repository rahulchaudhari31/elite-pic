import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import env from './config/env.js';
import { connectDatabase } from './config/db.js';
import apiRoutes from './routes/index.js';
import { ensureStorageFiles, seedBlogs } from './utils/storage.js';
import { apiLimiter } from './middleware/rateLimit.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.disable('x-powered-by');
app.set('trust proxy', 1);

app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false,
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);

app.use(
  cors((req, callback) => {
    const origin = req.header('Origin');

    if (!origin) {
      callback(null, { origin: false });
      return;
    }

    let sameHost = false;
    try {
      sameHost = new URL(origin).host === req.headers.host;
    } catch {
      sameHost = false;
    }

    const isLocalDev =
      env.nodeEnv !== 'production' &&
      /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin);

    const allowed = sameHost || env.clientOrigins.includes(origin) || isLocalDev;
    callback(null, { origin: allowed, credentials: false });
  })
);

app.use(express.json({ limit: '200kb' }));
app.use(express.urlencoded({ extended: true, limit: '200kb' }));

app.use('/api', apiLimiter, apiRoutes);
app.use('/api', notFoundHandler);

const clientDist = path.resolve(__dirname, '../client/dist');
const hasClientBuild = fs.existsSync(path.join(clientDist, 'index.html'));

if (hasClientBuild) {
  app.use(
    express.static(clientDist, {
      index: false,
      maxAge: env.isProduction ? '30d' : 0,
    })
  );

  app.get('*', (req, res) => {
    res.set('Cache-Control', 'no-cache');
    res.sendFile(path.join(clientDist, 'index.html'));
  });
} else {
  app.get('/', (req, res) => {
    res.json({
      service: 'elitepic-api',
      status: 'ready',
      message:
        'API is running. Start the React client with npm run dev:client, or build it with npm run build.',
      endpoints: [
        'GET /api/health',
        'GET /api/blogs',
        'GET /api/blogs/:slug',
        'POST /api/contact',
        'POST /api/consultation',
        'POST /api/newsletter',
      ],
    });
  });
}

app.use(errorHandler);

async function start() {
  try {
    await ensureStorageFiles();
  } catch (error) {
    console.warn('[storage] Could not prepare JSON fallback files:', error.message);
  }

  await connectDatabase();
  await seedBlogs();

  app.listen(env.port, () => {
    console.log(`ElitePic API running on http://localhost:${env.port} (${env.nodeEnv})`);
    if (!hasClientBuild) {
      console.log('[web] No client build found. Run npm run build to serve the site from Express.');
    }
  });
}

start().catch((error) => {
  console.error('[server] Failed to start:', error);
  process.exit(1);
});

export default app;
