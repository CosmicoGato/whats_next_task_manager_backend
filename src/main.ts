import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { Logger, ValidationPipe } from '@nestjs/common';
import { setupSwagger } from './docs/swagger.js';

async function bootstrap() {
  const logger = new Logger();
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');

  app.enableCors({ origin: process.env.FRONTEND_URL })

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true
    })
  );
  setupSwagger(app);
  await app.listen(process.env.APP_PORT ?? 3000);

  logger.log(`App Running On Port ${process.env.APP_PORT}`,'MAIN');
}
await bootstrap();
