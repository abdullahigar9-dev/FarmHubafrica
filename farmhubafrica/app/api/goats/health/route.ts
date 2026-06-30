import { prisma } from "@/lib/prisma";
import { healthRecordSchema } from "@/lib/validators";
import { failure, success, withErrorHandling } from "@/lib/api-response";

export const POST = withErrorHandling(async (request: Request) => {
  const body = await request.json();
  const parsed = healthRecordSchema.safeParse(body);

  if (!parsed.success) {
    return failure("Invalid health record", 400);
  }

  const record = await prisma.goatHealthRecord.create({
    data: {
      goatId: parsed.data.goatId,
      farmId: parsed.data.farmId,
      title: parsed.data.title,
      description: parsed.data.description,
      severity: parsed.data.severity,
    },
  });

  return success(record, 201);
});
