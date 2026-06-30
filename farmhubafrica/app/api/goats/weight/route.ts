import { prisma } from "@/lib/prisma";
import { weightSchema } from "@/lib/validators";
import { failure, success, withErrorHandling } from "@/lib/api-response";

export const POST = withErrorHandling(async (request: Request) => {
  const body = await request.json();
  const parsed = weightSchema.safeParse(body);

  if (!parsed.success) {
    return failure("Invalid weight data", 400);
  }

  const record = await prisma.weightHistory.create({
    data: {
      goatId: parsed.data.goatId,
      weight: parsed.data.weight,
      notes: parsed.data.notes ?? null,
    },
  });

  await prisma.goat.update({
    where: { id: parsed.data.goatId },
    data: { weight: parsed.data.weight },
  });

  return success(record, 201);
});
