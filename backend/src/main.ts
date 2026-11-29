import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module.js';
import { configurarApp } from './app.setup.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  configurarApp(app);

  const config = new DocumentBuilder().setTitle('Finanças Pessoal').setVersion('0.1.0').build();
  SwaggerModule.setup('api/docs', app, () => SwaggerModule.createDocument(app, config));

  // Sem autenticação: escuta apenas na própria máquina.
  await app.listen(process.env.PORT ?? 3001, process.env.HOST ?? '127.0.0.1');
}
await bootstrap();
