import prisma from "@/lib/db";

export async function getInvoicesDueSoon(limit = 5) {
  const today = new Date();
  const in7 = new Date(today);
  in7.setDate(today.getDate() + 7);
  return prisma.invoice.findMany({
    where: {
      status: { in: ["PENDING", "OVERDUE"] },
      dueDate: { gte: today, lte: in7 },
    },
    include: { tenant: true },
    orderBy: { dueDate: "asc" },
    take: limit,
  });
}
