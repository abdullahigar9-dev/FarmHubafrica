import { z } from "zod";

export const waitlistSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
});

export const goatSchema = z.object({
  tagNumber: z.string().min(1),
  name: z.string().min(1),
  breed: z.string().min(1),
  gender: z.enum(["MALE", "FEMALE"]),
  birthDate: z.string().optional().nullable(),
  weight: z.coerce.number().optional().nullable(),
  color: z.string().optional().nullable(),
  status: z.enum(["ACTIVE", "IN_TREATMENT", "PREGNANT", "SOLD", "DECEASED", "ARCHIVED"]).optional(),
  farmLocation: z.string().optional().nullable(),
  notes: z.string().optional().nullable(),
  farmId: z.string().min(1),
});

export const healthRecordSchema = z.object({
  goatId: z.string().min(1),
  farmId: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  severity: z.string().min(1),
});

export const vaccinationSchema = z.object({
  goatId: z.string().min(1),
  farmId: z.string().min(1),
  vaccineName: z.string().min(1),
  notes: z.string().optional().nullable(),
  nextDueAt: z.string().optional().nullable(),
});

export const breedingSchema = z.object({
  goatId: z.string().min(1),
  farmId: z.string().min(1),
  mateName: z.string().optional().nullable(),
  outcome: z.string().optional().nullable(),
  notes: z.string().optional().nullable(),
});

export const feedingSchema = z.object({
  goatId: z.string().min(1),
  farmId: z.string().min(1),
  feedType: z.string().min(1),
  quantity: z.coerce.number().min(0),
  notes: z.string().optional().nullable(),
});

export const weightSchema = z.object({
  goatId: z.string().min(1),
  weight: z.coerce.number().min(0),
  notes: z.string().optional().nullable(),
});

export const transactionSchema = z.object({
  farmId: z.string().min(1),
  goatId: z.string().optional().nullable(),
  description: z.string().min(1),
  amount: z.coerce.number().min(0),
  type: z.enum(["PURCHASE", "SALE", "EXPENSE", "INCOME"]),
});
