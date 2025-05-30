import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule);

  // Configurar validação global
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Configurar CORS
  app.enableCors();

  // Configurar prefixo global da API
  app.setGlobalPrefix('api');

  // Configurar Swagger
  const config = new DocumentBuilder()
    .setTitle('API de Gerenciamento de Produtores Rurais')
    .setDescription(
      'API para gerenciar produtores rurais, fazendas, culturas e safras',
    )
    .setVersion('1.0')
    .addTag('producers', 'Operações relacionadas a produtores rurais')
    .addTag('farms', 'Operações relacionadas a fazendas')
    .addTag('crops', 'Operações relacionadas a culturas e safras')
    .addTag('dashboard', 'Operações relacionadas ao dashboard')
    .addBearerAuth() // Preparação para futura autenticação
    .build();

  const document = SwaggerModule.createDocument(app, config);

  // Configurações adicionais do Swagger
  SwaggerModule.setup('api/docs', app, document, {
    swaggerOptions: {
      persistAuthorization: true,
      docExpansion: 'none',
      tagsSorter: 'alpha',
      operationsSorter: 'alpha',
      tryItOutEnabled: true,
      displayRequestDuration: true,
    },
  });

  const port = process.env.PORT || 3000;
  await app.listen(port);
  logger.log(`Application is running on: http://localhost:${port}`);
  logger.log(
    `Swagger documentation is available at: http://localhost:${port}/api/docs`,
  );
}

bootstrap();
