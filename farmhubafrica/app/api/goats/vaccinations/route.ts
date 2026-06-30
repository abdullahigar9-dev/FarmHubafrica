import { prisma } from "@/lib/prisma";
import { vaccinationSchema } from "@/lib/validators";
import { failure, success, withErrorHandling } from "@/lib/api-response";

export const POST = withErrorHandling(async (request: Request) => {
  const body = await request.json();
  const parsed = vaccinationSchema.safeParse(body);

  if (!parsed.success) {
    return failure("Invalid vaccination data", 400);
  }

  const record = await prisma.vaccination.create({
    data: {
      goatId: parsed.data.goatId,
      farmId: parsed.data.farmId,
      vaccineName: parsed.data.vaccineName,
      notes: parsed.data.notes ?? null,
      nextDueAt: parsed.data.nextDueAt ? new Date(parsed.data.nextDueAt) : null,
    },
  });

  return success(record, 201);
});
