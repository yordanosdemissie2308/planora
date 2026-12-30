import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { APP_FILTER, APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core'
import { envSchema } from './config/env.validation'
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter'
import { CorrelationIdInterceptor } from './common/interceptors/correlation-id.interceptor'
import { PermissionsGuard } from './common/guards/permissions.guard'
import { HealthController } from './modules/health/health.controller'

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      validationSchema: envSchema,
    }),
  ],
  controllers: [HealthController],
  providers: [
    { provide: APP_FILTER, useClass: AllExceptionsFilter },
    { provide: APP_INTERCEPTOR, useClass: CorrelationIdInterceptor },
    { provide: APP_GUARD, useClass: PermissionsGuard },
  ],
})
export class AppModule {}
