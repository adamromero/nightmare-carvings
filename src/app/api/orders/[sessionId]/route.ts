import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type RouteContext = {
   params: Promise<{ sessionId: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
   const { sessionId } = await context.params;

   const order = await prisma.order.findUnique({
      where: { stripeSessionId: sessionId },
      include: {
         items: {
            include: { pattern: true },
         },
      },
   });

   if (!order || order.status !== "paid") {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
   }

   return NextResponse.json({
      email: order.email,
      total: order.total,
      items: order.items.map((item) => ({
         title: item.pattern.title,
         pdfUrl: item.pattern.pdfUrl,
         price: item.price,
      })),
   });
}
