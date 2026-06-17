import Link from "next/link";

export default function CheckoutCancelPage() {
   return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center sm:px-6">
         <h1 className="text-2xl font-bold text-white">Payment Cancelled</h1>
         <p className="mt-3 text-zinc-400">
            Your payment was not completed. Your cart items are still saved.
         </p>
         <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link
               href="/checkout"
               className="rounded-lg bg-orange-500 px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-orange-400"
            >
               Return to Checkout
            </Link>
            <Link
               href="/patterns"
               className="rounded-lg border border-zinc-700 px-6 py-3 text-sm font-semibold text-zinc-300 transition-colors hover:border-green-500/50 hover:text-green-400"
            >
               Browse Patterns
            </Link>
         </div>
      </div>
   );
}
