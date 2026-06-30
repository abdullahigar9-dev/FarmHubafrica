import { prisma } from "@/lib/prisma";
import { breedingSchema } from "@/lib/validators";
import { failure, success, withErrorHandling } from "@/lib/api-response";

export const POST = withErrorHandling(async (request: Request) => {
  const body = await request.json();
  const parsed = breedingSchema.safeParse(body);

  if (!parsed.success) {
    return failure("Invalid breeding record", 400);
  }

  const record = await prisma.breedingRecord.create({
    data: {
      goatId: parsed.data.goatId,
      farmId: parsed.data.farmId,
      mateName: parsed.data.mateName ?? null,
      outcome: parsed.data.outcome ?? null,
      notes: parsed.data.notes ?? null,
    },
  });

  return success(record, 201);
});
