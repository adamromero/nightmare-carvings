"use client";

import { useState, type FormEvent } from "react";

export default function ContactPage() {
   const [submitted, setSubmitted] = useState(false);

   function handleSubmit(e: FormEvent<HTMLFormElement>) {
      e.preventDefault();
      setSubmitted(true);
   }

   return (
      <div className="mx-auto max-w-xl px-4 py-12 sm:px-6 lg:px-8">
         <h1 className="font-cinzel text-3xl font-bold text-white sm:text-4xl">
            Contact Us
         </h1>
         <p className="mt-3 text-zinc-400">
            Have a question about a pattern or need help with your order? Send
            us a message and we&apos;ll get back to you.
         </p>

         {submitted ? (
            <div className="mt-8 rounded-xl border border-green-500/30 bg-green-500/10 p-6 text-center">
               <p className="font-medium text-green-400">
                  Thank you for your message!
               </p>
               <p className="mt-2 text-sm text-zinc-400">
                  We&apos;ll be in touch soon.
               </p>
               <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 text-sm text-orange-500 hover:text-orange-400"
               >
                  Send another message
               </button>
            </div>
         ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
               <div>
                  <label
                     htmlFor="name"
                     className="block text-sm font-medium text-zinc-300"
                  >
                     Name
                  </label>
                  <input
                     type="text"
                     id="name"
                     name="name"
                     required
                     className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-white placeholder-zinc-500 outline-none transition-colors focus:border-orange-500"
                     placeholder="Your name"
                  />
               </div>
               <div>
                  <label
                     htmlFor="email"
                     className="block text-sm font-medium text-zinc-300"
                  >
                     Email
                  </label>
                  <input
                     type="email"
                     id="email"
                     name="email"
                     required
                     className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-white placeholder-zinc-500 outline-none transition-colors focus:border-orange-500"
                     placeholder="you@example.com"
                  />
               </div>
               <div>
                  <label htmlFor="subject">Subject</label>
                  <input
                     type="subject"
                     id="subject"
                     name="subject"
                     required
                     className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-white placeholder-zinc-500 outline-none transition-colors focus:border-orange-500"
                     placeholder="Message topic"
                  />
               </div>
               <div>
                  <label
                     htmlFor="message"
                     className="block text-sm font-medium text-zinc-300"
                  >
                     Message
                  </label>
                  <textarea
                     id="message"
                     name="message"
                     required
                     rows={5}
                     className="mt-1 w-full resize-none rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-white placeholder-zinc-500 outline-none transition-colors focus:border-orange-500"
                     placeholder="How can we help?"
                  />
               </div>
               <button
                  type="submit"
                  className="w-full rounded-lg bg-orange-500 py-3 text-sm font-semibold text-black transition-colors hover:bg-orange-400 sm:w-auto sm:px-8"
               >
                  Send Message
               </button>
            </form>
         )}
      </div>
   );
}
