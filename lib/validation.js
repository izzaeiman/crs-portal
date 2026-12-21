// lib/validation.js - request schemas for Route Handlers
import { z } from 'zod';

export const CourseInput = z.strictObject({        // strict: unknown keys (enrolled, isFeatured...) are rejected
  code: z.string().regex(/^[A-Z]{3}\d{3}$/, 'code must be 3 capital letters and 3 digits, e.g. CSC337'),
  title: z.string().trim().min(5).max(120),
  department: z.enum(['CS', 'SE', 'AI', 'DS']),
  creditHours: z.number().int().min(1).max(4),
  capacity: z.number().int().min(10).max(60),
});

// Turn zod issues into a short list the client can show next to each field
export function toDetails(error) {
  return error.issues.map(issue => ({
    field: issue.path.join('.') || (issue.keys ? issue.keys.join(', ') : '(body)'),
    message: issue.message,
  }));
}
