import { z } from 'zod';
import type { CvData } from '@/types/CvData';

const str = (max = 600) => z.string().max(max).default('');
const strList = (maxItems = 60, maxLen = 160) =>
  z.array(z.string().max(maxLen)).max(maxItems).default([]);

/**
 * Tolerant schema: every field has a default so older saved CVs, imported JSON
 * files and partially filled data all normalise into a complete `CvData`.
 */
export const cvSchema = z.object({
  profile: z
    .object({
      firstName: str(80),
      lastName: str(80),
      jobTitle: str(120),
      // Data URLs for uploaded photos are resized client-side to a few dozen KB.
      imageUrl: str(400_000),
      about: str(2500),
      philosophy: str(1200),
      dateOfBirth: str(40),
      gender: str(40),
      maritalStatus: str(40),
      religion: str(60),
      passportNo: z.string().max(40).optional(),
      passportIssueDate: z.string().max(40).optional(),
      passportExpiryDate: z.string().max(40).optional(),
    })
    .prefault({}),
  contact: z
    .object({
      phone: str(60),
      email: str(160),
      address: str(240),
      linkedin: str(300),
      github: z.string().max(300).optional(),
      portfolio: z.string().max(300).optional(),
      website: z.string().max(300).optional(),
    })
    .prefault({}),
  hardSkills: strList(),
  softSkills: strList(),
  awards: z
    .array(z.object({ title: str(160), year: str(20) }))
    .max(30)
    .default([]),
  certifications: z
    .array(z.object({ title: str(160), issuer: str(160), year: str(20) }))
    .max(30)
    .optional(),
  projects: z
    .array(
      z.object({
        title: str(160),
        description: str(1200),
        technologies: strList(30, 60),
        projectUrl: str(300),
        githubUrl: str(300),
        period: str(60),
      }),
    )
    .max(30)
    .default([]),
  education: z
    .array(
      z.object({
        period: str(60),
        institution: str(200),
        degree: z.string().max(200).optional(),
        gpa: z.string().max(40).optional(),
      }),
    )
    .max(20)
    .default([]),
  languages: z
    .array(z.object({ name: str(60), level: str(60) }))
    .max(20)
    .default([]),
  experience: z
    .array(
      z.object({
        company: str(160),
        period: str(60),
        title: str(160),
        achievements: strList(20, 500),
      }),
    )
    .max(30)
    .default([]),
  references: z
    .array(
      z.object({
        name: str(120),
        position: str(160),
        phone: str(60),
        email: str(160),
      }),
    )
    .max(10)
    .default([]),
  target: z
    .object({ company: str(120), role: str(120), description: str(8000) })
    .optional(),
  coverLetter: z
    .object({
      recipient: str(120),
      tone: z.enum(['professional', 'warm', 'direct']).default('professional'),
      body: str(6000),
    })
    .optional(),
  meta: z
    .object({
      category: z.string().max(40).optional(),
      specialization: z.string().max(60).optional(),
      updatedAt: z.string().max(40).optional(),
    })
    .optional(),
});

export type ParseResult =
  | { ok: true; data: CvData }
  | { ok: false; error: string };

/** Validate + normalise unknown input into a complete CvData. */
export function parseCv(input: unknown): ParseResult {
  const result = cvSchema.safeParse(input);
  if (!result.success) {
    const issue = result.error.issues[0];
    const where = issue?.path.join('.') || 'file';
    return { ok: false, error: `Invalid CV data at "${where}": ${issue?.message}` };
  }
  return { ok: true, data: result.data as CvData };
}

export function emptyCv(): CvData {
  return cvSchema.parse({}) as CvData;
}
