import { env } from './config/env.js';
import { connectDatabase } from './config/db.js';
import { createApp } from './app.js';

async function startServer() {
  await connectDatabase();
  const app = createApp();

  app.listen(env.port, () => {
    console.info(`[SafeSpace API] Listening on http://localhost:${env.port}`);
  });
}

startServer();
