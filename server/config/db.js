import mongoose from 'mongoose';
import env from './env.js';

mongoose.set('strictQuery', true);

let connectionPromise = null;
let connected = false;

export async function connectDatabase() {
  if (connectionPromise) return connectionPromise;

  connectionPromise = (async () => {
    try {
      await mongoose.connect(env.mongoUri, {
        serverSelectionTimeoutMS: 5000,
        autoIndex: !env.isProduction,
      });
      connected = true;
      console.log(`[db] MongoDB connected: ${mongoose.connection.host}/${mongoose.connection.name}`);
      return true;
    } catch (error) {
      connected = false;
      console.warn(
        `[db] MongoDB unavailable (${error.message}). Falling back to local JSON storage in server/data.`
      );
      return false;
    }
  })();

  return connectionPromise;
}

export function isDatabaseReady() {
  return connected && mongoose.connection.readyState === 1;
}

export function databaseStatus() {
  const states = ['disconnected', 'connected', 'connecting', 'disconnecting'];
  return {
    ready: isDatabaseReady(),
    state: states[mongoose.connection.readyState] || 'unknown',
    name: mongoose.connection.name || null,
  };
}

export default connectDatabase;
