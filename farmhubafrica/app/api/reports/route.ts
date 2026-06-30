import { prisma } from "@/lib/prisma";
import { success, withErrorHandling } from "@/lib/api-response";

export const GET = withErrorHandling(async () => {
  const reports = await prisma.report.findMany({ orderBy: { createdAt: "desc" }, take: 10 });
  return success(reports);
});

export const POST = withErrorHandling(async (request: Request) => {
  const body = await request.json();
  const report = await prisma.report.create({
    data: {
      farmId: body.farmId,
      userId: body.userId ?? null,
      title: body.title,
      content: body.content,
    },
  });
  return success(report, 201);
});
