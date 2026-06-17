import Link from "next/link";

const footerLinks = [
   { href: "/", label: "Home" },
   { href: "/patterns", label: "Patterns" },
   { href: "/about", label: "About" },
   { href: "/contact", label: "Contact" },
];

export default function Footer() {
   return (
      <footer className="mt-auto border-t border-[#f5deb3] bg-black">
         <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
               <p className="text-sm font-semibold text-orange-500">
                  Nightmare Carvings
               </p>
               <nav className="flex flex-wrap justify-center gap-4">
                  {footerLinks.map((link) => (
                     <Link
                        key={link.href}
                        href={link.href}
                        className="text-sm text-zinc-400 transition-colors hover:text-green-500"
                     >
                        {link.label}
                     </Link>
                  ))}
               </nav>
               <p className="text-xs text-zinc-500">
                  &copy; {new Date().getFullYear()} Nightmare Carvings
               </p>
            </div>
         </div>
      </footer>
   );
}
