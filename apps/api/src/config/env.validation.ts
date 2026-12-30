import { z } from 'zod'

const baseSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().min(1).max(65535).default(4000),
  API_PREFIX: z.string().startsWith('/').default('/api/v1'),
  CORS_ORIGINS: z.string().default('http://localhost:5173'),
  DATABASE_URL: z.string().startsWith('postgresql://').optional(),
  SESSION_SECRET: z.string().min(32).optional(),
  ENABLE_DOCS: z.enum(['true', 'false']).default('false'),
  FAYDA_PROVIDER: z.enum(['NONE', 'OFFICIAL']).default('NONE'),
})

export const envSchema = baseSchema.superRefine((config, ctx) => {
  if (config.NODE_ENV !== 'production') return
  if (!config.DATABASE_URL || !config.SESSION_SECRET) {
    ctx.addIssue({
      code: 'custom',
      message: 'Production requires DATABASE_URL and SESSION_SECRET',
    })
  }
  if (config.CORS_ORIGINS.includes('*')) {
    ctx.addIssue({
      code: 'custom',
      message: 'Wildcard CORS origins are not permitted in production',
      path: ['CORS_ORIGINS'],
    })
  }
})

export type EnvConfig = z.infer<typeof baseSchema>

export function validateEnv(config: Record<string, unknown>): EnvConfig {
  const parsed = envSchema.safeParse(config)
  if (!parsed.success) {
    throw new Error(`Invalid environment configuration: ${parsed.error.message}`)
  }
  return parsed.data
}
