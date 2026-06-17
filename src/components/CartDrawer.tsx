"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/cart";

export default function CartDrawer() {
   const { items, isOpen, closeCart, removeItem, updateQuantity, total } =
      useCart();

   useEffect(() => {
      const handleEscape = (e: KeyboardEvent) => {
         if (e.key === "Escape") closeCart();
      };
      if (isOpen) {
         document.addEventListener("keydown", handleEscape);
         document.body.style.overflow = "hidden";
      }
      return () => {
         document.removeEventListener("keydown", handleEscape);
         document.body.style.overflow = "";
      };
   }, [isOpen, closeCart]);

   return (
      <>
         {isOpen && (
            <div
               className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
               onClick={closeCart}
               aria-hidden="true"
            />
         )}

         <aside
            className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-zinc-950 shadow-2xl transition-transform duration-300 ease-in-out ${
               isOpen ? "translate-x-0" : "translate-x-full"
            }`}
            aria-label="Shopping cart"
         >
            <div className="flex items-center justify-between border-b border-zinc-800 px-6 py-4">
               <h2 className="text-lg font-semibold text-white">Your Cart</h2>
               <button
                  type="button"
                  onClick={closeCart}
                  aria-label="Close cart"
                  className="rounded-lg p-2 text-zinc-400 transition-colors hover:bg-zinc-900 hover:text-white"
               >
                  <svg
                     xmlns="http://www.w3.org/2000/svg"
                     fill="none"
                     viewBox="0 0 24 24"
                     strokeWidth={1.5}
                     stroke="currentColor"
                     className="h-5 w-5"
                  >
                     <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6 18 18 6M6 6l12 12"
                     />
                  </svg>
               </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
               {items.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center text-center">
                     <p className="text-zinc-400">Your cart is empty.</p>
                     <Link
                        href="/patterns"
                        onClick={closeCart}
                        className="mt-4 text-sm font-medium text-orange-500 hover:text-orange-400"
                     >
                        Browse patterns
                     </Link>
                  </div>
               ) : (
                  <ul className="space-y-4">
                     {items.map((item) => (
                        <li
                           key={item.patternId}
                           className="flex gap-4 rounded-lg border border-zinc-800 bg-zinc-900/50 p-3"
                        >
                           <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md">
                              <Image
                                 src={item.previewUrl}
                                 alt={item.title}
                                 fill
                                 className="object-cover"
                                 sizes="64px"
                              />
                           </div>
                           <div className="flex flex-1 flex-col">
                              <Link
                                 href={`/patterns/${item.slug}`}
                                 onClick={closeCart}
                                 className="text-sm font-medium text-white hover:text-orange-400"
                              >
                                 {item.title}
                              </Link>
                              <p className="text-sm text-orange-500">
                                 {formatPrice(item.price)}
                              </p>
                              <div className="mt-2 flex items-center gap-2">
                                 <button
                                    type="button"
                                    onClick={() =>
                                       updateQuantity(
                                          item.patternId,
                                          item.quantity - 1,
                                       )
                                    }
                                    disabled={item.quantity <= 1}
                                    className="flex h-7 w-7 items-center justify-center rounded border border-zinc-700 text-zinc-300 transition-colors hover:border-orange-500 hover:text-orange-400 disabled:opacity-40"
                                 >
                                    −
                                 </button>
                                 <span className="w-6 text-center text-sm text-zinc-300">
                                    {item.quantity}
                                 </span>
                                 <button
                                    type="button"
                                    onClick={() =>
                                       updateQuantity(
                                          item.patternId,
                                          item.quantity + 1,
                                       )
                                    }
                                    className="flex h-7 w-7 items-center justify-center rounded border border-zinc-700 text-zinc-300 transition-colors hover:border-orange-500 hover:text-orange-400"
                                 >
                                    +
                                 </button>
                                 <button
                                    type="button"
                                    onClick={() => removeItem(item.patternId)}
                                    className="ml-auto text-xs text-zinc-500 transition-colors hover:text-red-400"
                                 >
                                    Remove
                                 </button>
                              </div>
                           </div>
                        </li>
                     ))}
                  </ul>
               )}
            </div>

            {items.length > 0 && (
               <div className="border-t border-zinc-800 px-6 py-4">
                  <div className="mb-4 flex items-center justify-between">
                     <span className="text-zinc-400">Subtotal</span>
                     <span className="text-lg font-semibold text-white">
                        {formatPrice(total)}
                     </span>
                  </div>
                  <Link
                     href="/checkout"
                     onClick={closeCart}
                     className="block w-full rounded-lg bg-orange-500 py-3 text-center text-sm font-semibold text-black transition-colors hover:bg-orange-400"
                  >
                     Checkout
                  </Link>
               </div>
            )}
         </aside>
      </>
   );
}
