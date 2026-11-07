import { NextRequest, NextResponse } from "next/server";
import stripe from "@/lib/payments/stripe";
import prisma from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const { invoiceId, successUrl, cancelUrl } = await req.json();
    if (!invoiceId) return NextResponse.json({ error: "invoiceId required" }, { status: 400 });

    const invoice = await prisma.invoice.findUnique({
      where: { id: invoiceId },
      include: { tenant: true },
    });
    if (!invoice) return NextResponse.json({ error: "Invoice not found" }, { status: 404 });

    if (!stripe) {
      return NextResponse.json({
        error: "Stripe is not configured. Add STRIPE_SECRET_KEY to enable checkout.",
      }, { status: 503 });
    }

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: `Rent ${new Date(invoice.periodStart).toLocaleDateString()} - ${new Date(
                invoice.periodEnd
              ).toLocaleDateString()}`,
            },
            unit_amount: invoice.amount,
          },
          quantity: 1,
        },
      ],
      success_url: successUrl || `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?paid=1`,
      cancel_url: cancelUrl || `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?canceled=1`,
      metadata: {
        invoiceId: invoice.id,
      },
    });

    return NextResponse.json({ id: session.id, url: session.url });
  } catch (e: any) {
    console.error(e);
    return NextResponse.json({ error: e.message || "Internal error" }, { status: 500 });
  }
}
