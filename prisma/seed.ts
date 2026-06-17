import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import { PrismaClient } from "../src/generated/prisma/client";

const patterns = [
   // {
   //    slug: "haunted-mansion",
   //    title: "Haunted Mansion",
   //    description:
   //       "An intricate Victorian mansion silhouette with crooked windows and a full moon backdrop. A showstopper for intermediate carvers.",
   //    difficulty: "Medium",
   //    price: 199,
   //    previewUrl:
   //       "https://st2.depositphotos.com/1393398/9189/i/950/depositphotos_91899168-stock-photo-halloween-pumpkin-isolated-on-white.jpg",
   //    pdfUrl:
   //       "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
   //    tags: ["architecture", "spooky", "detailed"],
   // },
   // {
   //    slug: "spider-web-portal",
   //    title: "Spider Web Portal",
   //    description:
   //       "A cracked portal wrapped in dense spider webs with a glowing center. Designed for carvers who enjoy fine detail work.",
   //    difficulty: "Hard",
   //    price: 199,
   //    previewUrl:
   //       "https://st2.depositphotos.com/1393398/9189/i/950/depositphotos_91899168-stock-photo-halloween-pumpkin-isolated-on-white.jpg",
   //    pdfUrl:
   //       "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
   //    tags: ["spider", "web", "advanced"],
   // },
   // {
   //    slug: "graveyard-scene",
   //    title: "Graveyard Scene",
   //    description:
   //       "Tombstones, bare trees, and a raven perched on a fence. A atmospheric scene pattern that tells a story.",
   //    difficulty: "Medium",
   //    price: 199,
   //    previewUrl:
   //       "https://st2.depositphotos.com/1393398/9189/i/950/depositphotos_91899168-stock-photo-halloween-pumpkin-isolated-on-white.jpg",
   //    pdfUrl:
   //       "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
   //    tags: ["graveyard", "scene", "raven"],
   // },
   // {
   //    slug: "skull-flames",
   //    title: "Skull & Flames",
   //    description:
   //       "A dramatic flaming skull design with layered depth. Push your carving skills with this advanced pattern.",
   //    difficulty: "Hard",
   //    price: 199,
   //    previewUrl:
   //       "https://st2.depositphotos.com/1393398/9189/i/950/depositphotos_91899168-stock-photo-halloween-pumpkin-isolated-on-white.jpg",
   //    pdfUrl:
   //       "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
   //    tags: ["skull", "flames", "advanced"],
   // },

   {
      slug: "vampire",
      title: "Vampire",
      description: "A horrifying vampire who has just feasted on the living.",
      difficulty: "Medium",
      price: 199,
      previewUrl:
         "https://st2.depositphotos.com/1393398/9189/i/950/depositphotos_91899168-stock-photo-halloween-pumpkin-isolated-on-white.jpg",
      pdfUrl:
         "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      tags: ["tree", "face", "advanced"],
   },
   {
      slug: "sinister-grim",
      title: "Sinister Grim",
      description:
         "A classic jack-o'-lantern with a wicked, toothy smile. Perfect for experts looking to make a bold statement on their porch.",
      difficulty: "Hard",
      price: 199,
      previewUrl:
         "https://st2.depositphotos.com/1393398/9189/i/950/depositphotos_91899168-stock-photo-halloween-pumpkin-isolated-on-white.jpg",
      pdfUrl:
         "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      tags: ["classic", "beginner", "face"],
   },
   {
      slug: "black-cat",
      title: "Black Cat",
      description:
         "An arched-back black cat with piercing eyes. A charming design that works beautifully on medium-sized pumpkins.",
      difficulty: "Easy",
      price: 199,
      previewUrl:
         "https://st2.depositphotos.com/1393398/9189/i/950/depositphotos_91899168-stock-photo-halloween-pumpkin-isolated-on-white.jpg",
      pdfUrl:
         "https://st2.depositphotos.com/1393398/9189/i/950/depositphotos_91899168-stock-photo-halloween-pumpkin-isolated-on-white.jpg",
      tags: ["cat", "cute", "beginner"],
   },
   {
      slug: "witch-silhouette",
      title: "Witch Silhouette",
      description:
         "A flying witch against a crescent moon. Clean lines make this pattern approachable while still looking striking when lit.",
      difficulty: "Medium",
      price: 199,
      previewUrl:
         "https://st2.depositphotos.com/1393398/9189/i/950/depositphotos_91899168-stock-photo-halloween-pumpkin-isolated-on-white.jpg",
      pdfUrl:
         "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      tags: ["witch", "silhouette", "moon"],
   },
];

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
   console.log("Seeding patterns...");

   for (const pattern of patterns) {
      await prisma.pattern.upsert({
         where: { slug: pattern.slug },
         update: pattern,
         create: pattern,
      });
   }

   console.log(`Seeded ${patterns.length} patterns.`);
}

main()
   .catch((e) => {
      console.error(e);
      process.exit(1);
   })
   .finally(async () => {
      await prisma.$disconnect();
      await pool.end();
   });
