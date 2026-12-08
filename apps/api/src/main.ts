import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import helmet from 'helmet';
import { AppModule } from './app.module.js';
import { AppConfig } from './config/app-config.service.js';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  const config = app.get(AppConfig);

  // Derrière Apache : vraie IP client (limitation du formulaire de contact).
  app.set('trust proxy', 1);
  app.use(helmet());
  app.enableCors({ origin: config.get('SITE_URL') });
  app.setGlobalPrefix(config.get('API_PREFIX'));
  app.enableShutdownHooks();

  // 127.0.0.1 par défaut : seuls Apache et le front (réseau hôte) atteignent l'API.
  await app.listen(config.get('API_PORT'), config.get('BIND_HOST'));
}
await bootstrap();
