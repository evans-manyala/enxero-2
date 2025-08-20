import { z } from 'zod';
import { visitorSchema, type Visitor } from './visitor';

export const passSchema = z.object({
  id: z.string(),
  visitorId: z.string(),
  type: z.enum(['visitor', 'contractor', 'delivery', 'service']),
  validFrom: z.date(),
  validUntil: z.date(),
  status: z.enum(['active', 'expired', 'revoked']).default('active'),
  qrCode: z.string().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const vmsSettingsSchema = z.object({
  preRegistrationRequired: z.boolean().default(true),
  maxVisitorsPerTenant: z.number().min(1).max(100).default(10),
  blacklistDuration: z.number().min(1).max(365).default(30), // days
  requireHostApproval: z.boolean().default(true),
  allowMultiplePasses: z.boolean().default(false),
  parkingPassLimit: z.number().min(0).max(50).default(5),
});

export { visitorSchema, type Visitor };
export type Pass = z.infer<typeof passSchema>;
export type VMSSettings = z.infer<typeof vmsSettingsSchema>; 