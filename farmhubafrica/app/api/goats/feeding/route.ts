import { prisma } from "@/lib/prisma";
import { feedingSchema } from "@/lib/validators";
import { failure, success, withErrorHandling } from "@/lib/api-response";

export const POST = withErrorHandling(async (request: Request) => {
  const body = await request.json();
  const parsed = feedingSchema.safeParse(body);

  if (!parsed.success) {
    return failure("Invalid feeding record", 400);
  }

  const record = await prisma.feedingRecord.create({
    data: {
      goatId: parsed.data.goatId,
      farmId: parsed.data.farmId,
      feedType: parsed.data.feedType,
      quantity: parsed.data.quantity,
      notes: parsed.data.notes ?? null,
    },
  });

  return success(record, 201);
});
