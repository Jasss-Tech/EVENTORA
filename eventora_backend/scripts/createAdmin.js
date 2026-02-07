import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const email = "admin@eventora.com";
  const plainPassword = "admin123";

  const hashedPassword = await bcrypt.hash(plainPassword, 10);

  const user = await prisma.user.update({
    where: { email },
    data: {
      password: hashedPassword,
    },
  });

  console.log("✅ Admin password UPDATED successfully");
  console.log({
    email: user.email,
    role: user.role,
  });
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
