import type { CorsOptions } from '@nestjs/common';

const DEFAULT_ORIGINS = ['http://localhost:3000'];

export const corsConfig: CorsOptions = {
  origin: process.env.CORS_ORIGIN?.split(',') ?? DEFAULT_ORIGINS,
  credentials: true,
};
