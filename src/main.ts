import { NestFactory, Reflector } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ClassSerializerInterceptor, ValidationPipe } from '@nestjs/common';
import { join } from 'path';
import { NestExpressApplication } from '@nestjs/platform-express';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule); // Especifica el tipo de aplicación para usar características específicas de Express

  // Archivos estáticos
  app.useStaticAssets(join(__dirname, '..', 'uploads'), { prefix: '/uploads' }); // Sirve archivos estáticos desde la carpeta uploads, accesibles a través de /uploads en la URL

  // Validaciones
  app.useGlobalPipes(new ValidationPipe({
    skipMissingProperties: true,
    transform: true,
    whitelist: true,
    transformOptions: {
      enableImplicitConversion: true
    }
  })); // Habilita la validación global de DTOs usando class-validator
  app.useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector)));

  // Swagger
  const config = new DocumentBuilder()
    .setTitle('Burrito Lector API')
    .setDescription('API para la plataforma de reseñas literarias')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  app.enableCors();
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
