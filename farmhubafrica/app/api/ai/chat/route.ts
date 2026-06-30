import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { failure, success, withErrorHandling } from "@/lib/api-response";

export const POST = withErrorHandling(async (request: Request) => {
  const body = await request.json();
  const { farmId, message } = body as { farmId?: string; message?: string };

  if (!farmId || !message) {
    return failure("Farm ID and message are required", 400);
  }

  const farm = await prisma.farm.findUnique({ where: { id: farmId } });
  if (!farm) {
    return failure("Farm not found", 404);
  }

  const goats = await prisma.goat.findMany({
    where: { farmId },
    take: 5,
    select: { name: true, status: true, weight: true },
  });

  const reply = `Orion AI reviewed ${goats.length} goats on ${farm.name}. Recommended focus: monitor health alerts, review feeding consistency, and prepare vaccinations for animals with upcoming schedules.`;

  await prisma.aIConversation.create({
    data: {
      farmId,
      title: "Farm advisory",
      messages: JSON.stringify([{ role: "user", content: message }, { role: "assistant", content: reply }]),
    },
  });

  return success({ reply, context: goats });
});
