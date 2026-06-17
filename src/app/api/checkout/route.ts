import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getStripe } from "@/lib/stripe";
import { checkoutSchema } from "@/lib/validators";

export async function POST(request: Request) {
   try {
      const body = await request.json();
      const parsed = checkoutSchema.safeParse(body);

      if (!parsed.success) {
         return NextResponse.json(
            { error: "Invalid checkout data" },
            { status: 400 },
         );
      }

      const { email, items } = parsed.data;

      const patternIds = items.map((item) => item.patternId);
      const patterns = await prisma.pattern.findMany({
         where: { id: { in: patternIds } },
      });

      if (patterns.length !== patternIds.length) {
         return NextResponse.json(
            { error: "One or more patterns not found" },
            { status: 400 },
         );
      }

      const patternMap = new Map(patterns.map((p) => [p.id, p]));

      const orderItems = items.map((item) => {
         const pattern = patternMap.get(item.patternId)!;
         return {
            patternId: pattern.id,
            title: pattern.title,
            price: pattern.price,
            quantity: item.quantity,
         };
      });

      const siteUrl =
         process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

      const session = await getStripe().checkout.sessions.create({
         mode: "payment",
         customer_email: email,
         line_items: orderItems.map((item) => ({
            price_data: {
               currency: "usd",
               product_data: {
                  name: item.title,
                  metadata: { patternId: item.patternId },
               },
               unit_amount: item.price,
            },
            quantity: item.quantity,
         })),
         metadata: {
            items: JSON.stringify(
               orderItems.map((item) => ({
                  patternId: item.patternId,
                  price: item.price,
                  quantity: item.quantity,
               })),
            ),
         },
         success_url: `${siteUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
         cancel_url: `${siteUrl}/checkout/cancel`,
      });

      return NextResponse.json({ url: session.url });
   } catch (error) {
      console.error("Checkout error:", error);
      return NextResponse.json(
         { error: "Failed to create checkout session" },
         { status: 500 },
      );
   }
}
