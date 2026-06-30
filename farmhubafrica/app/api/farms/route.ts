import { prisma } from "@/lib/prisma";
import { failure, success, withErrorHandling } from "@/lib/api-response";

export const GET = withErrorHandling(async () => {
  const farms = await prisma.farm.findMany({
    include: { goats: true, workers: true },
    orderBy: { createdAt: "desc" },
  });
  return success(farms);
});

export const POST = withErrorHandling(async (request: Request) => {
  const body = await request.json();
  const farm = await prisma.farm.create({
    data: {
      name: body.name,
      location: body.location,
      description: body.description ?? null,
      ownerId: body.ownerId,
    },
  });

  return success(farm, 201);
});
