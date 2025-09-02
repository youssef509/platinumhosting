import { z } from 'zod';

// Domain validation schema
export const domainNameSchema = z
  .string()
  .min(1, 'Domain name is required')
  .max(253, 'Domain name is too long')
  .regex(
    /^[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?)*$/,
    'Invalid domain name format'
  )
  .refine((domain) => {
    // Additional validation: no consecutive dots, no leading/trailing dots
    return !domain.includes('..') && !domain.startsWith('.') && !domain.endsWith('.');
  }, 'Invalid domain name format');

// SLD (Second Level Domain) validation - without extension
export const sldSchema = z
  .string()
  .min(1, 'Domain name is required')
  .max(63, 'Domain name is too long')
  .regex(
    /^[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?$/,
    'Domain name can only contain letters, numbers, and hyphens (not at the beginning or end)'
  );

// TLD validation
export const tldSchema = z
  .string()
  .min(2, 'TLD must be at least 2 characters')
  .max(24, 'TLD is too long')
  .regex(/^[a-zA-Z][a-zA-Z0-9-]*[a-zA-Z0-9]$/, 'Invalid TLD format');

// Domain search request schema
export const domainSearchRequestSchema = z.object({
  domain: z.string().min(1, 'Domain is required'),
  searchType: z.enum(['single', 'bulk']).default('bulk'),
  extensions: z.array(z.string()).optional(),
});

// Domain result schema
export const domainResultSchema = z.object({
  domain: z.string(),
  available: z.boolean(),
  offered: z.boolean(),
  icann: z.boolean(),
  transferable: z.boolean(),
  extension: z.string(),
  sld: z.string(),
  error: z.string().optional(),
});

// ICDSoft API response schemas
export const icdSoftDomainCheckResponseSchema = z.object({
  status: z.boolean(),
  data: z.object({
    domain: z.string(),
    available: z.number(),
    transfer: z.number(),
    offered: z.number(),
    icann: z.number(),
    epp: z.number(),
    hosted: z.number(),
  }),
  messages: z.array(z.string()).optional(),
  ttl: z.number().optional(),
});

export const icdSoftDomainParseResponseSchema = z.object({
  status: z.boolean(),
  data: z.object({
    sld: z.string(),
    tld: z.string(),
  }),
});

// Type exports
export type DomainSearchRequest = z.infer<typeof domainSearchRequestSchema>;
export type DomainResult = z.infer<typeof domainResultSchema>;
export type ICDSoftDomainCheckResponse = z.infer<typeof icdSoftDomainCheckResponseSchema>;
export type ICDSoftDomainParseResponse = z.infer<typeof icdSoftDomainParseResponseSchema>;
