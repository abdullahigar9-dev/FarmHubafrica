import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("farmhub2026", 12);

  const owner = await prisma.user.upsert({
    where: { email: "abdullahi@farmhub.africa" },
    update: {},
    create: {
      name: "Abdullahi Bala Gar",
      email: "abdullahi@farmhub.africa",
      passwordHash,
      role: "ADMIN",
    },
  });

  const farm = await prisma.farm.upsert({
    where: { id: "demo-farm" },
    update: {},
    create: {
      id: "demo-farm",
      name: "Bauchi Dairy Farm",
      location: "Bauchi, Nigeria",
      description: "A premium mixed livestock farm pilot for FarmHub Africa",
      ownerId: owner.id,
    },
  });

  await prisma.goat.upsert({
    where: { tagNumber: "GH-001" },
    update: {},
    create: {
      tagNumber: "GH-001",
      name: "Amina",
      breed: "Boer",
      gender: "FEMALE",
      birthDate: new Date("2023-02-14"),
      weight: 42,
      color: "White",
      status: "ACTIVE",
      farmLocation: "North Pen",
      notes: "High productivity doe",
      farmId: farm.id,
    },
  });

  await prisma.goat.upsert({
    where: { tagNumber: "GH-002" },
    update: {},
    create: {
      tagNumber: "GH-002",
      name: "Bala",
      breed: "West African Dwarf",
      gender: "MALE",
      birthDate: new Date("2022-08-01"),
      weight: 38,
      color: "Brown",
      status: "ACTIVE",
      farmLocation: "South Pen",
      notes: "Calm and healthy",
      farmId: farm.id,
    },
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
