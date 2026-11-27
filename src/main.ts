import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Permite que o frontend (servido em outra origem/porta) acesse a API
  app.enableCors();

  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
