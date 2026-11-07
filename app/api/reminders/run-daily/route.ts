import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";
import { sendEmail } from "@/lib/email/resend";
import { upcomingDueTemplate, dueTodayTemplate } from "@/lib/reminders/email-templates";

function startOfDay(d: Date) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}
function addDays(d: Date, days: number) {
  const x = new Date(d);
  x.setDate(x.getDate() + days);
  return x;
}

export async function POST(_req: NextRequest) {
  const today = startOfDay(new Date());
  const in7 = startOfDay(addDays(today, 7));

  // Find invoices due in 7 days and due today
  const [dueIn7, dueToday] = await Promise.all([
    prisma.invoice.findMany({
      where: { dueDate: { gte: in7, lt: addDays(in7, 1) }, status: { in: ["PENDING", "OVERDUE"] } },
      include: { tenant: true },
    }),
    prisma.invoice.findMany({
      where: { dueDate: { gte: today, lt: addDays(today, 1) }, status: { in: ["PENDING", "OVERDUE"] } },
      include: { tenant: true },
    }),
  ]);

  let sent = 0;
  for (const inv of dueIn7) {
    if (!inv.tenant?.email) continue;
    const html = upcomingDueTemplate({
      tenantName: inv.tenant.name,
      dueDate: inv.dueDate,
      amountCents: inv.amount,
    });
    const r = await sendEmail({
      to: inv.tenant.email,
      subject: "Upcoming rent due in 7 days",
      html,
    });
    await prisma.communication.create({
      data: {
        tenantId: inv.tenantId,
        invoiceId: inv.id,
        channel: "email",
        subject: "Upcoming rent due in 7 days",
        body: html,
        provider: "resend",
        providerMsgId: (r as any)?.data?.id || undefined,
        status: (r as any)?.error ? "error" : "sent",
        sentAt: new Date(),
      },
    });
    sent++;
  }

  for (const inv of dueToday) {
    if (!inv.tenant?.email) continue;
    const html = dueTodayTemplate({
      tenantName: inv.tenant.name,
      amountCents: inv.amount,
    });
    const r = await sendEmail({
      to: inv.tenant.email,
      subject: "Rent due today",
      html,
    });
    await prisma.communication.create({
      data: {
        tenantId: inv.tenantId,
        invoiceId: inv.id,
        channel: "email",
        subject: "Rent due today",
        body: html,
        provider: "resend",
        providerMsgId: (r as any)?.data?.id || undefined,
        status: (r as any)?.error ? "error" : "sent",
        sentAt: new Date(),
      },
    });
    sent++;
  }

  return NextResponse.json({ sent });
}
