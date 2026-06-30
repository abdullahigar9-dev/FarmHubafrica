import { prisma } from "@/lib/prisma";
import { transactionSchema } from "@/lib/validators";
import { failure, success, withErrorHandling } from "@/lib/api-response";

export const GET = withErrorHandling(async () => {
  const transactions = await prisma.financialTransaction.findMany({
    orderBy: { createdAt: "desc" },
    take: 20,
  });
  return success(transactions);
});

export const POST = withErrorHandling(async (request: Request) => {
  const body = await request.json();
  const parsed = transactionSchema.safeParse(body);

  if (!parsed.success) {
    return failure("Invalid transaction data", 400);
  }

  const transaction = await prisma.financialTransaction.create({
    data: {
      farmId: parsed.data.farmId,
      goatId: parsed.data.goatId ?? null,
      description: parsed.data.description,
      amount: parsed.data.amount,
      type: parsed.data.type,
    },
  });

  return success(transaction, 201);
});
