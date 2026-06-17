"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/cart";

type PatternCardProps = {
   id: string;
   slug: string;
   title: string;
   description: string;
   difficulty: string;
   price: number;
   previewUrl: string;
   tags: string[];
};

function difficultyColor(difficulty: string): string {
   switch (difficulty.toLowerCase()) {
      case "easy":
         return "bg-green-500/20 text-green-400 border-green-500/30";
      case "medium":
         return "bg-orange-500/20 text-orange-400 border-orange-500/30";
      case "hard":
         return "bg-red-500/20 text-red-400 border-red-500/30";
      default:
         return "bg-zinc-500/20 text-zinc-400 border-zinc-500/30";
   }
}

export default function PatternCard({
   id,
   slug,
   title,
   description,
   difficulty,
   price,
   previewUrl,
   tags,
}: PatternCardProps) {
   const { addItem } = useCart();

   const handleAddToCart = () => {
      addItem({
         patternId: id,
         slug,
         title,
         price,
         previewUrl,
      });
   };

   return (
      <article className="group flex flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 transition-colors hover:border-orange-500/40">
         <Link
            href={`/patterns/${slug}`}
            className="relative aspect-square overflow-hidden"
         >
            <Image
               src={previewUrl}
               alt={title}
               fill
               className="object-cover transition-transform duration-300 group-hover:scale-105"
               sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            <span
               className={`absolute left-3 top-3 rounded-full border px-2.5 py-0.5 text-xs font-medium ${difficultyColor(difficulty)}`}
            >
               {difficulty}
            </span>
         </Link>

         <div className="flex flex-1 flex-col p-4">
            <Link href={`/patterns/${slug}`}>
               <h3 className="text-lg font-semibold text-white transition-colors group-hover:text-orange-400">
                  {title}
               </h3>
            </Link>
            <p className="mt-1 line-clamp-2 text-sm text-zinc-400">
               {description}
            </p>

            <div className="mt-2 flex flex-wrap gap-1.5">
               {tags.slice(0, 3).map((tag) => (
                  <span
                     key={tag}
                     className="rounded-full border border-green-500/20 bg-green-500/10 px-2 py-0.5 text-xs text-green-400"
                  >
                     {tag}
                  </span>
               ))}
            </div>

            <div className="mt-auto flex items-center justify-between pt-4">
               <span className="text-lg font-bold text-orange-500">
                  {formatPrice(price)}
               </span>
               <button
                  type="button"
                  onClick={handleAddToCart}
                  className="cursor-pointer rounded-lg bg-orange-500 px-4 py-2 text-sm font-semibold text-black transition-colors hover:bg-orange-400"
               >
                  Add to Cart
               </button>
            </div>
         </div>
      </article>
   );
}
