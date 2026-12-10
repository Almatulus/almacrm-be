import { StandardSchemaValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';
import { appConfig } from './config/app.config.js';
import { corsConfig } from './config/cors.config.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });

  app.setGlobalPrefix(appConfig.globalPrefix);
  app.enableCors(corsConfig);
  app.useGlobalPipes(new StandardSchemaValidationPipe());

  await app.listen(appConfig.port);
}
await bootstrap();
