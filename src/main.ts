import * as crypto from 'crypto';

if (!(global as any).crypto) {
  (global as any).crypto = {
    randomUUID: crypto.randomUUID,
  };
}

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { Logger, NestMiddleware, Injectable } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { CustomLoggerService } from './shared/services/logger.service';

@Injectable()
class LoggerMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const { method, originalUrl, ip } = req;
    const startTime = Date.now();

    res.on('finish', () => {
      const duration = Date.now() - startTime;
      const { statusCode } = res;
      const contentLength = res.get('content-length');

      Logger.log(
        `${method} ${originalUrl} ${statusCode} ${contentLength} - ${duration}ms - ${ip}`,
        'RequestLogger',
      );
    });
    next();
  }
}

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: new CustomLoggerService(),
  });

  app.use(new LoggerMiddleware().use);
  Logger.log('🚀 Application starting...', 'Bootstrap');

  const config = new DocumentBuilder()
    .setTitle('Rural Producers API')
    .setDescription('Gerenciamento de produtores, fazendas, safras e culturas.')
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document);

  await app.listen(3001);
  Logger.log(
    `🚀 Application is running on: ${await app.getUrl()}`,
    'Bootstrap',
  );
}
bootstrap();
