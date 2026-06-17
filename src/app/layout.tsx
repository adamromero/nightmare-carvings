import type { Metadata } from "next";
import {
   Geist,
   Geist_Mono,
   Cinzel_Decorative,
   Montserrat,
} from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";
import "./globals.css";

const cinzel = Cinzel_Decorative({
   variable: "--font-cinzel-decorative",
   weight: "400",
   subsets: ["latin"],
});

const montserrat = Montserrat({
   variable: "--font-montserrat",
   weight: "400",
   subsets: ["latin"],
});

export const metadata: Metadata = {
   title: "Nightmare Carvings | Pumpkin Carving Patterns",
   description:
      "Premium digital pumpkin carving patterns for every skill level. Download instantly and carve something spooky.",
};

export default function RootLayout({
   children,
}: Readonly<{
   children: React.ReactNode;
}>) {
   return (
      <html
         lang="en"
         className={`${cinzel.variable} ${montserrat.variable} h-full antialiased`}
      >
         <body className="flex min-h-full flex-col bg-background text-foreground">
            <Providers>
               <Header />
               <main className="flex-1">{children}</main>
               <Footer />
            </Providers>
         </body>
      </html>
   );
}
