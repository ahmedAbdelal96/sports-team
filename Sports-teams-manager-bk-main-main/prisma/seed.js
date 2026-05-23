const { PrismaClient, Role, Gender } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  // Super Admin 1
  const superAdmin1Email = 'admin@sporttm.org';
  const existingAdmin1 = await prisma.user.findUnique({
    where: { email: superAdmin1Email },
  });

  if (!existingAdmin1) {
    const hashedPassword1 = await bcrypt.hash('Admin@12345', 10);
    const admin1 = await prisma.user.create({
      data: {
        name: 'Super Admin',
        role: Role.SUPER_ADMIN,
        email: superAdmin1Email,
        civilNumber: 'SA001',
        nationality: 'Egypt',
        gender: Gender.MALE,
        password: hashedPassword1,
        tempPassword: false,
        superAdmin: {
          create: {},
        },
      },
    });
    console.log('✅ Super Admin 1 created:', admin1.email);
  } else {
    console.log('⚠️  Super Admin 1 already exists:', superAdmin1Email);
  }

  // Super Admin 2
  const superAdmin2Email = 'superadmin@sporttm.org';
  const existingAdmin2 = await prisma.user.findUnique({
    where: { email: superAdmin2Email },
  });

  if (!existingAdmin2) {
    const hashedPassword2 = await bcrypt.hash('SuperAdmin@2024', 10);
    const admin2 = await prisma.user.create({
      data: {
        name: 'System Administrator',
        role: Role.SUPER_ADMIN,
        email: superAdmin2Email,
        civilNumber: 'SA002',
        nationality: 'Egypt',
        gender: Gender.MALE,
        password: hashedPassword2,
        tempPassword: false,
        superAdmin: {
          create: {},
        },
      },
    });
    console.log('✅ Super Admin 2 created:', admin2.email);
  } else {
    console.log('⚠️  Super Admin 2 already exists:', superAdmin2Email);
  }

  console.log('🎉 Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
