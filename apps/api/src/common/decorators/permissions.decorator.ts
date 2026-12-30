import { SetMetadata } from '@nestjs/common'

export const PERMISSIONS_KEY = 'planora_permissions'

export const RequirePermissions = (...permissions: string[]) => SetMetadata(PERMISSIONS_KEY, permissions)
