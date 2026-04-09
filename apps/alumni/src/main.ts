import { NestFactory } from '@nestjs/core';
import { AlumniModule } from './alumni.module';

async function bootstrap() {
  const app = await NestFactory.create(AlumniModule);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();
