import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getStripe } from "@/lib/stripe";
import { sendOrderConfirmationEmail } from "@/lib/email";

export async function POST(request: Request) {
   const body = await request.text();
   const signature = request.headers.get("stripe-signature");

   if (!signature) {
      return NextResponse.json(
         { error: "Missing stripe-signature header" },
         { status: 400 },
      );
   }

   let event;
   try {
      event = getStripe().webhooks.constructEvent(
         body,
         signature,
         process.env.STRIPE_WEBHOOK_SECRET!,
      );
   } catch (err) {
      console.error("Webhook signature verification failed:", err);
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
   }

   if (event.type === "checkout.session.completed") {
      const session = event.data.object;

      const existing = await prisma.order.findUnique({
         where: { stripeSessionId: session.id },
      });

      if (existing) {
         return NextResponse.json({ received: true });
      }

      const email = session.customer_email || session.customer_details?.email;
      if (!email) {
         console.error("No email on checkout session:", session.id);
         return NextResponse.json({ error: "No email" }, { status: 400 });
      }

      const itemsMeta = session.metadata?.items;
      if (!itemsMeta) {
         console.error("No items metadata on session:", session.id);
         return NextResponse.json({ error: "No items" }, { status: 400 });
      }

      const items = JSON.parse(itemsMeta) as {
         patternId: string;
         price: number;
         quantity: number;
      }[];

      const patternIds = items.map((i) => i.patternId);
      const patterns = await prisma.pattern.findMany({
         where: { id: { in: patternIds } },
      });

      if (patterns.length !== patternIds.length) {
         console.error("Invalid pattern IDs in session metadata:", session.id);
         return NextResponse.json(
            { error: "Invalid patterns" },
            { status: 400 },
         );
      }

      const total = items.reduce(
         (sum, item) => sum + item.price * item.quantity,
         0,
      );

      const order = await prisma.order.create({
         data: {
            stripeSessionId: session.id,
            email,
            total,
            status: "paid",
            items: {
               create: items.flatMap((item) =>
                  Array.from({ length: item.quantity }, () => ({
                     patternId: item.patternId,
                     price: item.price,
                  })),
               ),
            },
         },
         include: {
            items: {
               include: { pattern: true },
            },
         },
      });

      const siteUrl =
         process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
      const successUrl = `${siteUrl}/checkout/success?session_id=${session.id}`;

      const emailItems = order.items.map((item) => ({
         title: item.pattern.title,
         pdfUrl: item.pattern.pdfUrl,
         price: item.price,
      }));

      try {
         await sendOrderConfirmationEmail(email, emailItems, total, successUrl);
      } catch (err) {
         console.error("Failed to send order email:", err);
      }
   }

   return NextResponse.json({ received: true });
}
