import mongoose from 'mongoose';
import { env } from './env.js';

const READY_STATE_LABELS = {
  0: 'disconnected',
  1: 'connected',
  2: 'connecting',
  3: 'disconnecting',
};

export function getDatabaseStatus() {
  const readyState = mongoose.connection.readyState;
  return {
    configured: Boolean(env.mongodbUri),
    status: READY_STATE_LABELS[readyState] || 'disconnected',
    connected: readyState === 1,
  };
}

/**
 * Connects Mongoose to MongoDB when MONGODB_URI is provided.
 * Does not invent credentials or log connection strings.
 */
export async function connectDatabase() {
  if (!env.mongodbUri) {
    console.warn('[SafeSpace DB] MONGODB_URI is not set. Running without a database connection.');
    return false;
  }

  try {
    await mongoose.connect(env.mongodbUri, {
      serverSelectionTimeoutMS: 5000,
    });
    console.info('[SafeSpace DB] Connected to MongoDB.');
    return true;
  } catch (error) {
    console.error('[SafeSpace DB] MongoDB connection failed:', error.message);
    return false;
  }
}
