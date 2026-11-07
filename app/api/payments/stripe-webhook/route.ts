import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import stripe from "@/lib/payments/stripe";
import prisma from "@/lib/db";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const sig = req.headers.get("stripe-signature");
  const whSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!sig || !whSecret) return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  if (!stripe) return NextResponse.json({ error: "Stripe is not configured." }, { status: 503 });

  const buf = await req.arrayBuffer();
  const rawBody = Buffer.from(buf);

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, sig, whSecret);
  } catch (err: any) {
    console.error("Webhook signature verification failed.", err.message);
    return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const invoiceId = session.metadata?.invoiceId;
    const amount_total = session.amount_total || 0;
    const currency = session.currency || "usd";

    if (invoiceId) {
      // Idempotent upsert of payment
      const providerTxnId = session.payment_intent as string;
      await prisma.$transaction(async (tx) => {
        await tx.payment.upsert({
          where: { providerTxnId },
          update: {},
          create: {
            invoiceId,
            provider: "stripe",
            providerTxnId,
            amount: amount_total,
            currency,
            status: "succeeded",
          },
        });
        await tx.invoice.update({
          where: { id: invoiceId },
          data: { status: "PAID" },
        });
      });
    }
  }

  return NextResponse.json({ received: true });
}
