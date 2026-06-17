export const metadata = {
   title: "About | Nightmare Carvings",
   description:
      "Learn about Nightmare Carvings and our passion for pumpkin art.",
};

export default function AboutPage() {
   return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
         <h1 className="font-cinzel text-3xl font-bold text-white sm:text-4xl">
            About Nightmare Carvings
         </h1>

         <div className="mt-8 space-y-6 text-zinc-400 leading-relaxed">
            <p>
               Nightmare Carvings was born from a lifelong obsession with
               Halloween and the art of pumpkin carving. What started as
               hand-drawn patterns shared with friends has grown into a
               collection of premium digital designs for carvers of every skill
               level.
            </p>
            <p>
               Each pattern is carefully crafted to balance visual impact with
               carve-ability. Whether you&apos;re a first-timer looking for a
               classic jack-o&apos;-lantern or a seasoned carver ready for
               intricate detail work, we have something to make your porch the
               talk of the neighborhood.
            </p>
            <p>
               Our patterns are delivered as high-resolution PDFs that you can
               print at home. Tape them to your pumpkin, trace the design, and
               carve away. No subscriptions, no accounts — just buy, download,
               and carve.
            </p>
         </div>

         <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {[
               {
                  title: "Instant Delivery",
                  description:
                     "Download your patterns immediately after purchase.",
               },
               {
                  title: "All Skill Levels",
                  description:
                     "Easy, medium, and hard designs for every carver.",
               },
               {
                  title: "Print at Home",
                  description: "High-res PDFs ready for any standard printer.",
               },
            ].map((feature) => (
               <div
                  key={feature.title}
                  className="rounded-xl border border-zinc-800 bg-zinc-950 p-6"
               >
                  <h3 className="font-semibold text-orange-500">
                     {feature.title}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-400">
                     {feature.description}
                  </p>
               </div>
            ))}
         </div>
      </div>
   );
}
