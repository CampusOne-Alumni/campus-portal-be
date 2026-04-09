import { NestFactory } from '@nestjs/core';
import { GraduationModule } from './graduation.module';

async function bootstrap() {
  const app = await NestFactory.create(GraduationModule);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();
