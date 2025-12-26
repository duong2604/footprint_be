import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { VersioningType } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  app.setGlobalPrefix("api");
  app.enableVersioning({
    prefix: "v",
    defaultVersion: "1",
    type: VersioningType.URI,
  })
  const configService  = app.get(ConfigService);
  const port  = configService.get<number>("PORT");
  await app.listen(port ?? 3000);
}

bootstrap();
