import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

export const buildOpenApiDocument = (app: INestApplication) => {
  const config = new DocumentBuilder()
    .setTitle("What's Next · Task Manager API")
    .setDescription('API REST para gestionar proyectos y tareas.')
    .setVersion('0.0.1')
    .addBearerAuth()
    .build();

  return SwaggerModule.createDocument(app, config);
};

export const setupSwagger = (app: INestApplication) => {
  SwaggerModule.setup('api/docs', app, () => buildOpenApiDocument(app));
};
