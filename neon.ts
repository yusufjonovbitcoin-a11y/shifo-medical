import { defineConfig } from '@neon/config/v1';

export default defineConfig({
  functions: {
    shifoapi: {
      name: 'Shifokorlda API',
      source: './functions/shifo/index.ts',
      env: {
        SHIFO_NEON_GATEWAY_KEY: { value: process.env.SHIFO_NEON_GATEWAY_KEY, required: true },
        OPENAI_API_KEY: { value: process.env.OPENAI_API_KEY, required: true },
        TELEGRAM_BOT_TOKEN: { value: process.env.TELEGRAM_BOT_TOKEN, required: true },
        TELEGRAM_CHAT_ID: { value: process.env.TELEGRAM_CHAT_ID, required: true },
        GOOGLE_ANALYTICS_CREDENTIALS: {
          value: process.env.GOOGLE_ANALYTICS_CREDENTIALS,
          required: false,
          onUndefined: 'skip',
        },
      },
    },
  },
});
