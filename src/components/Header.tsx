"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";

import { FaShoppingCart } from "react-icons/fa";

const navLinks = [
   { href: "/", label: "Home" },
   { href: "/patterns", label: "Patterns" },
   { href: "/about", label: "About" },
   { href: "/contact", label: "Contact" },
];

export default function Header() {
   const pathname = usePathname();
   const { itemCount, toggleCart } = useCart();

   return (
      <header className="sticky top-0 z-40 border-b border-[#f5deb3] bg-black/90">
         <div className="mx-auto flex flex-col md:flex-row max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
            <Link href="/" className="group flex items-center gap-2">
               <span className="font-cinzel text-xl font-bold tracking-tight text-[#f5deb3] transition-colors group-hover:text-[#f3a20a] sm:text-2xl">
                  Nightmare Carvings
               </span>
            </Link>

            <nav className="hidden items-center gap-6 md:flex">
               {navLinks.map((link) => (
                  <Link
                     key={link.href}
                     href={link.href}
                     className={`text-sm font-medium transition-colors hover:text-[#f3a20a] ${
                        pathname === link.href
                           ? "text-[#f3a20a]"
                           : "text-[#f5deb3]"
                     }`}
                  >
                     {link.label}
                  </Link>
               ))}
            </nav>

            <div className="flex items-center gap-3">
               <nav className="flex items-center gap-3 md:hidden">
                  {navLinks.map((link) => (
                     <Link
                        key={link.href}
                        href={link.href}
                        className={`text-sm font-medium transition-colors hover:text-[#f3a20a] ${
                           pathname === link.href
                              ? "text-[#f3a20a]"
                              : "text-[#f5deb3]"
                        }`}
                     >
                        {link.label}
                     </Link>
                  ))}
               </nav>

               <button
                  type="button"
                  onClick={toggleCart}
                  aria-label="Open cart"
                  className="relative rounded-lg p-2 text-[#f5deb3] transition-colors hover:bg-zinc-900 hover:text-[#f3a20a] cursor-pointer"
               >
                  <FaShoppingCart className="text-xl md:text-2xl" />

                  {itemCount > 0 && (
                     <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-xs font-bold text-black">
                        {itemCount > 9 ? "9+" : itemCount}
                     </span>
                  )}
               </button>
            </div>
         </div>
      </header>
   );
}
