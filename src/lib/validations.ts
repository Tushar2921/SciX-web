import { z } from 'zod'

export const bookingSchema = z.object({
  serviceType: z.enum([
    'EXPERIMENTAL_DESIGN',
    'MOLECULAR_BIOLOGY',
    'SEQUENCING_ANALYSIS',
    'BIOINFORMATICS',
    'ACADEMIC_RESEARCH',
    'SCIENTIFIC_WRITING',
    'DIAGNOSTIC_OPTIMIZATION',
    'GRANT_STRUCTURING',
  ]),
  date: z.string().min(1, 'Date is required'),
  timeSlot: z.string().min(1, 'Time slot is required'),
  duration: z.number().int().min(30).max(240).default(60),
  notes: z.string().max(2000).optional(),
  turnstileToken: z.string().optional(),
})

export const publicBookingSchema = z.object({
  serviceType: bookingSchema.shape.serviceType,
  date: z.string().min(1, 'Please choose a date'),
  notes: z.string().trim().min(10, 'Please share at least a few details about your project').max(2000),
  contactName: z.string().min(2, 'Please enter your name').max(100),
  contactEmail: z.string().email('Please enter a valid email address').max(254),
})

export const inquirySchema = z.object({
  type: z.enum([
    'GENERAL',
    'DEMO_REQUEST',
    'PROJECT_UPDATE',
    'TECHNICAL_SUPPORT',
    'BILLING',
    'PARTNERSHIP',
  ]),
  subject: z.string().min(5, 'Subject must be at least 5 characters').max(200),
  message: z.string().min(20, 'Message must be at least 20 characters').max(5000),
  turnstileToken: z.string().optional(),
})

export const publicInquirySchema = z.object({
  type: bookingSchema.shape.serviceType,
  subject: inquirySchema.shape.subject,
  message: inquirySchema.shape.message,
  contactName: z.string().min(2, 'Please enter your name').max(100),
  contactEmail: z.string().email('Please enter a valid email address').max(254),
})

export const inquiryReplySchema = z.object({
  message: z.string().min(1, 'Reply cannot be empty').max(5000),
  isInternal: z.boolean().default(false),
})

export const updateInquiryStatusSchema = z.object({
  id: z.string().min(1, 'Inquiry ID is required'),
  status: z.enum([
    'SUBMITTED',
    'IN_REVIEW',
    'SCHEDULED',
    'IN_PROGRESS',
    'COMPLETED',
    'CLOSED',
  ]),
  assignedTo: z.string().optional(),
  priority: z.number().int().min(1).max(5).optional(),
})

export const userProfileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Invalid email address'),
  currentPassword: z.string().min(8).optional(),
  newPassword: z.string().min(8, 'Password must be at least 8 characters').optional(),
  confirmPassword: z.string().optional(),
}).refine((data) => {
  if (data.currentPassword && !data.newPassword) return false
  if (data.newPassword && !data.currentPassword) return false
  if (data.newPassword && data.newPassword !== data.confirmPassword) return false
  return true
}, {
  message: 'Passwords do not match or current password is required',
  path: ['confirmPassword'],
})

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
  turnstileToken: z.string().optional(),
})

export const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
  turnstileToken: z.string().optional(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
})

export const mfaSetupSchema = z.object({
  token: z.string().length(6, 'MFA code must be 6 digits'),
})

export const timeSlotSchema = z.object({
  date: z.string().min(1, 'Date is required'),
  startTime: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/, 'Invalid time format'),
  endTime: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/, 'Invalid time format'),
  capacity: z.number().int().min(1).max(10).default(1),
})

export const settingsSchema = z.object({
  siteName: z.string().min(1).max(100),
  siteTagline: z.string().min(1).max(200),
  contactEmail: z.string().email(),
  demoBookingEnabled: z.boolean(),
  maxBookingDaysAhead: z.number().int().min(1).max(365),
  minBookingNoticeHours: z.number().int().min(0).max(168),
  rateLimitRequests: z.number().int().min(1).max(1000),
  rateLimitWindowMs: z.number().int().min(60000).max(86400000),
  emailFrom: z.string().email(),
})

export type BookingInput = z.infer<typeof bookingSchema>
export type PublicBookingInput = z.infer<typeof publicBookingSchema>
export type InquiryInput = z.infer<typeof inquirySchema>
export type PublicInquiryInput = z.infer<typeof publicInquirySchema>
export type InquiryReplyInput = z.infer<typeof inquiryReplySchema>
export type UpdateInquiryStatusInput = z.infer<typeof updateInquiryStatusSchema>
export type UserProfileInput = z.infer<typeof userProfileSchema>
export type LoginInput = z.infer<typeof loginSchema>
export type RegisterInput = z.infer<typeof registerSchema>
export type MFASetupInput = z.infer<typeof mfaSetupSchema>
export type TimeSlotInput = z.infer<typeof timeSlotSchema>
export type SettingsInput = z.infer<typeof settingsSchema>
