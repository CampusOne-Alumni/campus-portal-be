import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AlumniModule } from './alumni.module';
import { AlumniManifest } from './alumni.manifest';

async function bootstrap() {
  const app = await NestFactory.create(AlumniModule);

  // Global validation pipe — enforces all DTOs via class-validator
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,           // Strip unknown fields
      forbidNonWhitelisted: true, // Reject unknown fields
      transform: true,           // Auto-convert types (e.g. string→number)
    }),
  );

  app.enableCors();
  app.setGlobalPrefix('api/v1');

  const port = process.env.ALUMNI_PORT ?? 3002;
  await app.listen(port);

  console.log(`[Alumni Service] Running on http://localhost:${port}`);
  console.log(`[Alumni Service] Health: http://localhost:${port}/api/v1/${AlumniManifest.healthEndpoint.replace('/api/v1/', '')}`);
}

bootstrap();
