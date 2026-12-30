import 'reflect-metadata'
import { ValidationPipe } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { NestFactory } from '@nestjs/core'
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'
import cookieParser from 'cookie-parser'
import helmet from 'helmet'
import { rateLimit } from 'express-rate-limit'
import { AppModule } from './app.module'

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule)
  const config = app.get(ConfigService)

  const prefix = config.get<string>('API_PREFIX', '/api/v1')
  const origins = config.get<string>('CORS_ORIGINS', 'http://localhost:5173').split(',').map((origin) => origin.trim())

  app.setGlobalPrefix(prefix)
  app.use(helmet())
  app.use(cookieParser())
  app.use(rateLimit({ windowMs: 60_000, limit: 120, standardHeaders: 'draft-7', legacyHeaders: false }))
  app.enableCors({
    origin: origins,
    credentials: true,
    methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Correlation-Id', 'X-CSRF-Token'],
  })
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }))

  if (config.get<string>('ENABLE_DOCS') === 'true') {
    const swagger = new DocumentBuilder()
      .setTitle('Planora API')
      .setDescription('Shared API for Planora web and mobile applications')
      .setVersion('0.1.0')
      .build()
    SwaggerModule.setup('api/docs', app, SwaggerModule.createDocument(app, swagger))
  }

  await app.listen(config.get<number>('PORT', 4000))
}

void bootstrap()
