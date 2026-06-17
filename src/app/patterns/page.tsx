import PatternCard from "@/components/PatternCard";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export const metadata = {
   title: "Patterns | Nightmare Carvings",
   description: "Browse our collection of premium pumpkin carving patterns.",
};

export default async function PatternsPage() {
   const patterns = await prisma.pattern.findMany({
      orderBy: { createdAt: "asc" },
   });

   return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
         <div className="mb-10">
            <h1 className="font-cinzel text-3xl font-bold text-white sm:text-4xl">
               Carving Patterns
            </h1>
            <p className="mt-3 max-w-2xl text-zinc-400">
               Choose from our collection of hand-crafted pumpkin carving
               patterns. Each design includes a printable PDF with step-by-step
               carving guides.
            </p>
         </div>

         {patterns.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
               {patterns.map((pattern) => (
                  <PatternCard key={pattern.id} {...pattern} />
               ))}
            </div>
         ) : (
            <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-12 text-center">
               <p className="text-zinc-400">No patterns found.</p>
               <p className="mt-2 text-sm text-zinc-500">
                  Run <code className="text-orange-500">npm run db:seed</code>{" "}
                  to populate the database.
               </p>
            </div>
         )}
      </div>
   );
}
