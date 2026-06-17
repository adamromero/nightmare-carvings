import Link from "next/link";
import PatternCard from "@/components/PatternCard";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function HomePage() {
   const featuredPatterns = await prisma.pattern.findMany({
      take: 3,
      orderBy: { createdAt: "asc" },
   });

   return (
      <div>
         <section className="relative overflow-hidden border-b border-zinc-800 bg-gradient-to-b from-zinc-950 to-black px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-orange-500/10 via-transparent to-transparent" />
            <div className="relative mx-auto max-w-7xl text-center">
               <h1 className="font-cinzel text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                  Carve Your <span className="text-orange-500">Nightmares</span>
               </h1>
               <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-400">
                  Premium digital pumpkin carving patterns for every skill
                  level. Download instantly, print at home, and create something
                  truly spooky.
               </p>
               <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                  <Link
                     href="/patterns"
                     className="rounded-lg bg-orange-500 px-8 py-3 text-sm font-semibold text-black transition-colors hover:bg-orange-400"
                  >
                     Browse Patterns
                  </Link>
                  <Link
                     href="/about"
                     className="rounded-lg border border-zinc-700 px-8 py-3 text-sm font-semibold text-zinc-300 transition-colors hover:border-green-500/50 hover:text-green-400"
                  >
                     Our Story
                  </Link>
               </div>
            </div>
         </section>

         <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="mb-10 flex items-end justify-between">
               <div>
                  <h2 className="text-2xl font-bold text-white sm:text-3xl">
                     Featured Patterns
                  </h2>
                  <p className="mt-2 text-zinc-400">
                     Hand-picked designs to get you started
                  </p>
               </div>
               <Link
                  href="/patterns"
                  className="hidden text-sm font-medium text-green-500 transition-colors hover:text-green-400 sm:block"
               >
                  View all &rarr;
               </Link>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
               {featuredPatterns.map((pattern) => (
                  <PatternCard key={pattern.id} {...pattern} />
               ))}
            </div>

            {featuredPatterns.length === 0 && (
               <p className="text-center text-zinc-500">
                  No patterns available yet. Run the database seed to get
                  started.
               </p>
            )}

            <div className="mt-8 text-center sm:hidden">
               <Link
                  href="/patterns"
                  className="text-sm font-medium text-green-500 transition-colors hover:text-green-400"
               >
                  View all patterns &rarr;
               </Link>
            </div>
         </section>
      </div>
   );
}
