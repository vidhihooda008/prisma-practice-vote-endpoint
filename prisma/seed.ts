import { prisma } from "../src/prisma.js";
async function main() {
  await prisma.vote.deleteMany();
  await prisma.post.deleteMany();
  await prisma.post.createMany({
    data: [
      { title: "Postgres tips" },
      { title: "Prisma transactions" },
      { title: "Raw SQL basics" },
    ],
  });
  console.log("seeded 3 posts");
}
main().then(() => prisma.$disconnect());
