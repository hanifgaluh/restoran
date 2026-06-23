import dotenv from 'dotenv';

dotenv.config();

export const env = {
  port: process.env.PORT || 5002,
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  pocketbaseUrl: process.env.POCKETBASE_URL || '',
  geminiApiKey: process.env.GEMINI_API_KEY || '',
  geminiModel: process.env.GEMINI_MODEL || 'gemini-3.5-flash',
};
