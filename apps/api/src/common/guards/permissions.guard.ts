import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common'
import { Reflector } from '@nestjs/core'
import { PERMISSIONS_KEY } from '../decorators/permissions.decorator'

export type AuthenticatedPrincipal = {
  id: string
  permissions: string[]
}

@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const required = this.reflector.getAllAndOverride<string[]>(PERMISSIONS_KEY, [
      context.getHandler(),
      context.getClass(),
    ])
    if (!required || required.length === 0) return true

    const request = context.switchToHttp().getRequest<{ user?: AuthenticatedPrincipal }>()
    const user = request.user
    if (!user || !Array.isArray(user.permissions)) {
      throw new ForbiddenException('Authentication is required for this action')
    }

    const granted = new Set(user.permissions)
    if (!required.every((permission) => granted.has(permission))) {
      throw new ForbiddenException('Insufficient permissions')
    }
    return true
  }
}
