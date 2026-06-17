import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AddToCartButton from "@/components/AddToCartButton";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/cart";

export const dynamic = "force-dynamic";

type Props = {
   params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props) {
   const { slug } = await params;
   const pattern = await prisma.pattern.findUnique({ where: { slug } });
   if (!pattern) return { title: "Pattern Not Found" };
   return {
      title: `${pattern.title} | Nightmare Carvings`,
      description: pattern.description,
   };
}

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

export default async function PatternDetailPage({ params }: Props) {
   const { slug } = await params;
   const pattern = await prisma.pattern.findUnique({ where: { slug } });

   if (!pattern) notFound();

   return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
         <Link
            href="/patterns"
            className="mb-8 inline-flex items-center text-sm text-zinc-400 transition-colors hover:text-orange-400"
         >
            &larr; Back to patterns
         </Link>

         <div className="grid gap-10 lg:grid-cols-2">
            <div className="relative aspect-square overflow-hidden rounded-xl border border-zinc-800">
               <Image
                  src={pattern.previewUrl}
                  alt={pattern.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
               />
            </div>

            <div className="flex flex-col">
               <div className="flex items-center gap-3">
                  <span
                     className={`rounded-full border px-3 py-1 text-sm font-medium ${difficultyColor(pattern.difficulty)}`}
                  >
                     {pattern.difficulty}
                  </span>
               </div>

               <h1 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
                  {pattern.title}
               </h1>

               <p className="mt-2 text-2xl font-bold text-orange-500">
                  {formatPrice(pattern.price)}
               </p>

               <p className="mt-6 text-zinc-400 leading-relaxed">
                  {pattern.description}
               </p>

               <div className="mt-6 flex flex-wrap gap-2">
                  {pattern.tags.map((tag) => (
                     <span
                        key={tag}
                        className="rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1 text-sm text-green-400"
                     >
                        {tag}
                     </span>
                  ))}
               </div>

               <div className="mt-8">
                  <AddToCartButton
                     patternId={pattern.id}
                     slug={pattern.slug}
                     title={pattern.title}
                     price={pattern.price}
                     previewUrl={pattern.previewUrl}
                  />
               </div>

               <div className="mt-8 rounded-lg border border-zinc-800 bg-zinc-950 p-4">
                  <h3 className="text-sm font-semibold text-white">
                     What&apos;s included
                  </h3>
                  <ul className="mt-2 space-y-1 text-sm text-zinc-400">
                     <li>High-resolution printable PDF pattern</li>
                     <li>Step-by-step carving guide</li>
                     <li>Instant download after purchase</li>
                  </ul>
               </div>
            </div>
         </div>
      </div>
   );
}
