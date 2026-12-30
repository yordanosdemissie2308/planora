import { z } from 'zod'

export const identifierSchema = z.string().min(1).max(128)

export const emailSchema = z.email().max(254)

export const passwordSchema = z.string().min(12).max(128)

export const paginationQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
})

export const loginRequestSchema = z.object({
  email: emailSchema,
  password: z.string().min(1).max(128),
})

export const organizerOnboardingStartSchema = z.object({
  organizerType: z.enum(['INDEPENDENT', 'COMPANY']),
  displayName: z.string().trim().min(2).max(120),
  consentToVerification: z.literal(true),
})

export const verificationConsentSchema = z.object({
  consentGiven: z.literal(true),
  consentVersion: z.string().min(1).max(32),
})

export type LoginRequest = z.infer<typeof loginRequestSchema>
export type OrganizerOnboardingStartRequest = z.infer<typeof organizerOnboardingStartSchema>
export type PaginationQuery = z.infer<typeof paginationQuerySchema>
