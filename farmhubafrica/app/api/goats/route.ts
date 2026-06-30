import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { goatSchema } from "@/lib/validators";
import { failure, success, withErrorHandling } from "@/lib/api-response";

export const GET = withErrorHandling(async () => {
  const goats = await prisma.goat.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      healthRecords: true,
      vaccinations: true,
      pregnancies: true,
      feedingRecords: true,
      weightHistory: true,
    },
  });

  return success(goats);
});

export const POST = withErrorHandling(async (request: Request) => {
  const body = await request.json();
  const parsed = goatSchema.safeParse(body);

  if (!parsed.success) {
    return failure("Invalid goat data", 400);
  }

  const goat = await prisma.goat.create({
    data: {
      tagNumber: parsed.data.tagNumber,
      name: parsed.data.name,
      breed: parsed.data.breed,
      gender: parsed.data.gender,
      birthDate: parsed.data.birthDate ? new Date(parsed.data.birthDate) : null,
      weight: parsed.data.weight ?? null,
      color: parsed.data.color ?? null,
      status: parsed.data.status ?? "ACTIVE",
      farmLocation: parsed.data.farmLocation ?? null,
      notes: parsed.data.notes ?? null,
      farm: {
        connect: { id: parsed.data.farmId },
      },
    },
  });

  return success(goat, 201);
});
