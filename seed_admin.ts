import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  const email = "admin@vidhivat.com";
  const password = "adminpassword";

  const existingAdmin = await prisma.user.findUnique({
    where: { email }
  });

  if (existingAdmin) {
    console.log("Admin account already exists!");
    return;
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const admin = await prisma.user.create({
    data: {
      name: "Super Admin",
      email,
      mobile: "9999999999",
      passwordHash,
      role: "ADMIN",
    }
  });

  console.log("Admin account successfully created!");
  console.log("Email: admin@vidhivat.com");
  console.log("Password: adminpassword");
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
