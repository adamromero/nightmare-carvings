import Link from "next/link";
import ClearCartOnSuccess from "@/components/ClearCartOnSuccess";
import { formatPrice } from "@/lib/cart";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

type Props = {
   searchParams: Promise<{ session_id?: string }>;
};

export default async function CheckoutSuccessPage({ searchParams }: Props) {
   const { session_id } = await searchParams;

   if (!session_id) {
      return (
         <div className="mx-auto max-w-xl px-4 py-16 text-center">
            <h1 className="text-2xl font-bold text-white">Order not found</h1>
            <p className="mt-3 text-zinc-400">Missing session information.</p>
            <Link
               href="/patterns"
               className="mt-6 inline-block text-orange-500 hover:text-orange-400"
            >
               Browse patterns
            </Link>
         </div>
      );
   }

   const order = await prisma.order.findUnique({
      where: { stripeSessionId: session_id },
      include: {
         items: {
            include: { pattern: true },
         },
      },
   });

   if (!order || order.status !== "paid") {
      return (
         <div className="mx-auto max-w-xl px-4 py-16 text-center">
            <h1 className="text-2xl font-bold text-white">
               Processing your order...
            </h1>
            <p className="mt-3 text-zinc-400">
               Your payment was received. If downloads don&apos;t appear
               shortly, check your email for the download links.
            </p>
            <Link
               href="/patterns"
               className="mt-6 inline-block text-orange-500 hover:text-orange-400"
            >
               Continue browsing
            </Link>
         </div>
      );
   }

   return (
      <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
         <ClearCartOnSuccess />
         <div className="rounded-xl border border-green-500/30 bg-green-500/10 p-6 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-500/20">
               <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="h-6 w-6 text-green-400"
               >
                  <path
                     strokeLinecap="round"
                     strokeLinejoin="round"
                     d="m4.5 12.75 6 6 9-13.5"
                  />
               </svg>
            </div>
            <h1 className="text-2xl font-bold text-white">Order Confirmed!</h1>
            <p className="mt-2 text-zinc-400">
               Download links have been sent to{" "}
               <span className="text-white">{order.email}</span>
            </p>
         </div>

         <div className="mt-8 rounded-xl border border-zinc-800 bg-zinc-950 p-6">
            <h2 className="text-lg font-semibold text-white">Your Downloads</h2>
            <ul className="mt-4 space-y-3">
               {order.items.map((item) => (
                  <li
                     key={item.id}
                     className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-900/50 px-4 py-3"
                  >
                     <div>
                        <p className="font-medium text-white">
                           {item.pattern.title}
                        </p>
                        <p className="text-sm text-zinc-500">
                           {formatPrice(item.price)}
                        </p>
                     </div>
                     <a
                        href={item.pattern.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg bg-green-500/20 px-4 py-2 text-sm font-medium text-green-400 transition-colors hover:bg-green-500/30"
                     >
                        Download PDF
                     </a>
                  </li>
               ))}
            </ul>

            <div className="mt-6 flex items-center justify-between border-t border-zinc-800 pt-4">
               <span className="text-zinc-400">Total paid</span>
               <span className="text-lg font-bold text-orange-500">
                  {formatPrice(order.total)}
               </span>
            </div>
         </div>

         <div className="mt-8 text-center">
            <Link
               href="/patterns"
               className="text-sm font-medium text-orange-500 transition-colors hover:text-orange-400"
            >
               Browse more patterns &rarr;
            </Link>
         </div>
      </div>
   );
}
