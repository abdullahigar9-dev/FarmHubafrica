import { prisma } from "@/lib/prisma";
import { failure, success, withErrorHandling } from "@/lib/api-response";

export const GET = withErrorHandling(async (_request: Request, { params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const goat = await prisma.goat.findUnique({
    where: { id },
    include: {
      healthRecords: true,
      vaccinations: true,
      pregnancies: true,
      feedingRecords: true,
      weightHistory: true,
      breedingRecords: true,
      birthRecords: true,
    },
  });

  if (!goat) {
    return failure("Goat not found", 404);
  }

  return success(goat);
});

export const PATCH = withErrorHandling(async (request: Request, { params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const body = await request.json();
  const goat = await prisma.goat.update({
    where: { id },
    data: {
      ...body,
      birthDate: body.birthDate ? new Date(body.birthDate) : undefined,
    },
  });

  return success(goat);
});

export const DELETE = withErrorHandling(async (_request: Request, { params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  await prisma.goat.delete({ where: { id } });
  return success({ deleted: true });
});
