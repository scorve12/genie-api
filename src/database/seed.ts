import { PrismaClient } from '@prisma/client';
import { coffeeBeansData } from './seeds/coffee-beans.seed';
import { questionsData } from './seeds/questions.seed';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting database seeding...');

  // Clear existing data
  await prisma.question.deleteMany();
  await prisma.coffee.deleteMany();

  // Seed coffee beans
  console.log('Seeding coffee beans...');
  for (const bean of coffeeBeansData) {
    await prisma.coffee.create({ data: bean });
  }
  console.log(`✓ Seeded ${coffeeBeansData.length} coffee beans`);

  // Seed questions
  console.log('Seeding questions...');
  for (const question of questionsData) {
    await prisma.question.create({ data: question });
  }
  console.log(`✓ Seeded ${questionsData.length} questions`);

  console.log('Database seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
