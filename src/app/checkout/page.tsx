"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/cart";

export default function CheckoutPage() {
   const { items, total, updateQuantity, removeItem } = useCart();
   const [email, setEmail] = useState("");
   const [loading, setLoading] = useState(false);
   const [error, setError] = useState("");

   async function handleCheckout() {
      if (!email) {
         setError("Please enter your email address.");
         return;
      }
      if (items.length === 0) {
         setError("Your cart is empty.");
         return;
      }

      setLoading(true);
      setError("");

      try {
         const res = await fetch("/api/checkout", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
               email,
               items: items.map((item) => ({
                  patternId: item.patternId,
                  quantity: item.quantity,
               })),
            }),
         });

         const data = await res.json();

         if (!res.ok) {
            throw new Error(data.error || "Checkout failed");
         }

         window.location.href = data.url;
      } catch (err) {
         setError(err instanceof Error ? err.message : "Something went wrong");
         setLoading(false);
      }
   }

   if (items.length === 0) {
      return (
         <div className="mx-auto max-w-xl px-4 py-16 text-center sm:px-6">
            <h1 className="text-2xl font-bold text-white">
               Your cart is empty
            </h1>
            <p className="mt-3 text-zinc-400">
               Add some patterns before checking out.
            </p>
            <Link
               href="/patterns"
               className="mt-6 inline-block rounded-lg bg-orange-500 px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-orange-400"
            >
               Browse Patterns
            </Link>
         </div>
      );
   }

   return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
         <h1 className="text-3xl font-bold text-white">Checkout</h1>
         <p className="mt-2 text-zinc-400">
            Guest checkout — no account required.
         </p>

         <div className="mt-8 space-y-4">
            {items.map((item) => (
               <div
                  key={item.patternId}
                  className="flex gap-4 rounded-xl border border-zinc-800 bg-zinc-950 p-4"
               >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg">
                     <Image
                        src={item.previewUrl}
                        alt={item.title}
                        fill
                        className="object-cover"
                        sizes="80px"
                     />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                     <div className="flex items-start justify-between">
                        <div>
                           <h3 className="font-medium text-white">
                              {item.title}
                           </h3>
                           <p className="text-sm text-orange-500">
                              {formatPrice(item.price)}
                           </p>
                        </div>
                        <button
                           type="button"
                           onClick={() => removeItem(item.patternId)}
                           className="text-xs text-zinc-500 hover:text-red-400"
                        >
                           Remove
                        </button>
                     </div>
                     <div className="flex items-center gap-2">
                        <button
                           type="button"
                           onClick={() =>
                              updateQuantity(item.patternId, item.quantity - 1)
                           }
                           disabled={item.quantity <= 1}
                           className="flex h-7 w-7 items-center justify-center rounded border border-zinc-700 text-zinc-300 hover:border-orange-500 disabled:opacity-40"
                        >
                           −
                        </button>
                        <span className="w-6 text-center text-sm text-zinc-300">
                           {item.quantity}
                        </span>
                        <button
                           type="button"
                           onClick={() =>
                              updateQuantity(item.patternId, item.quantity + 1)
                           }
                           className="flex h-7 w-7 items-center justify-center rounded border border-zinc-700 text-zinc-300 hover:border-orange-500"
                        >
                           +
                        </button>
                        <span className="ml-auto text-sm font-medium text-white">
                           {formatPrice(item.price * item.quantity)}
                        </span>
                     </div>
                  </div>
               </div>
            ))}
         </div>

         <div className="mt-8 rounded-xl border border-zinc-800 bg-zinc-950 p-6">
            <label
               htmlFor="checkout-email"
               className="block text-sm font-medium text-zinc-300"
            >
               Email address
            </label>
            <p className="mt-1 text-xs text-zinc-500">
               We&apos;ll send your download links to this email.
            </p>
            <input
               type="email"
               id="checkout-email"
               value={email}
               onChange={(e) => setEmail(e.target.value)}
               required
               className="mt-3 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-white placeholder-zinc-500 outline-none transition-colors focus:border-orange-500"
               placeholder="you@example.com"
            />

            <div className="mt-6 flex items-center justify-between border-t border-zinc-800 pt-4">
               <span className="text-zinc-400">Total</span>
               <span className="text-xl font-bold text-white">
                  {formatPrice(total)}
               </span>
            </div>

            {error && <p className="mt-4 text-sm text-red-400">{error}</p>}

            <button
               type="button"
               onClick={handleCheckout}
               disabled={loading}
               className="cursor-pointer mt-6 w-full rounded-lg bg-orange-500 py-3 text-sm font-semibold text-black transition-colors hover:bg-orange-400 disabled:opacity-50"
            >
               {loading ? "Redirecting to Stripe..." : "Pay with Stripe"}
            </button>
         </div>
      </div>
   );
}
