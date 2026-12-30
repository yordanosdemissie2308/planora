import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common'
import { randomUUID } from 'node:crypto'
import type { Observable } from 'rxjs'

@Injectable()
export class CorrelationIdInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const response = context.switchToHttp().getResponse<{ setHeader: (name: string, value: string) => void }>()
    const request = context.switchToHttp().getRequest<{ headers: Record<string, unknown>; correlationId?: string }>()
    const incoming = request.headers['x-correlation-id']
    const correlationId = typeof incoming === 'string' && incoming.length <= 128 ? incoming : randomUUID()
    request.correlationId = correlationId
    response.setHeader('X-Correlation-Id', correlationId)
    return next.handle()
  }
}
