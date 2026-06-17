"use client";

import { useCart } from "@/context/CartContext";

type AddToCartButtonProps = {
   patternId: string;
   slug: string;
   title: string;
   price: number;
   previewUrl: string;
};

export default function AddToCartButton({
   patternId,
   slug,
   title,
   price,
   previewUrl,
}: AddToCartButtonProps) {
   const { addItem } = useCart();

   return (
      <button
         type="button"
         onClick={() => addItem({ patternId, slug, title, price, previewUrl })}
         className="w-full cursor-pointer rounded-lg bg-orange-500 px-8 py-3 text-sm font-semibold text-black transition-colors hover:bg-orange-400 sm:w-auto"
      >
         Add to Cart
      </button>
   );
}
