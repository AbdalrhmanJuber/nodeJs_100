const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function findUsersByDomain() {
  const users = await prisma.user.findMany({
    where: {
      email: {
        endsWith: "@example.com"
      }
    }
  });
  console.log("Users with @example.com:", users);
}

findUsersByDomain()
  .catch(console.error)
  .finally(() => prisma.$disconnect());

/*  a-ahm@Abdalrhman ~\....\nodejs_100  node .\prisma\q55.cjs
Users with @example.com: [] */
