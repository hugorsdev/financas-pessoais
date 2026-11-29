import { INestApplication, ValidationPipe } from '@nestjs/common';

/** Configuração compartilhada entre o servidor e os testes e2e. */
export function configurarApp(app: INestApplication): void {
  app.setGlobalPrefix('api');
  app.enableCors({ origin: 'http://localhost:3000' });
  app.useGlobalPipes(
    new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }),
  );
}
