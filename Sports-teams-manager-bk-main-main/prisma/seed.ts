import 'dotenv/config';
import {
  AttendanceStatus,
  PenaltyType,
  PlayerStatus,
  PrismaClient,
  SessionStatus,
  Severity,
  WeekDays,
} from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import { hash } from 'bcryptjs';
import { PermissionsEnum } from '../src/enums/permissions.enum';

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error('DATABASE_URL is not set in the environment.');
}

const pool = new Pool({ connectionString: databaseUrl });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

const addDays = (base: Date, days: number) =>
  new Date(base.getTime() + days * 24 * 60 * 60 * 1000);

const makeDate = (year: number, month: number, day: number) =>
  new Date(Date.UTC(year, month - 1, day, 9, 0, 0));

async function main() {
  console.log('🌱 Starting seed...');

  const superAdminRole = await prisma.role.upsert({
    where: { name: 'SUPER_ADMIN' },
    update: {},
    create: {
      name: 'SUPER_ADMIN',
      arabicName: 'مشرف عام',
    },
  });

  const allPermissions = Object.values(PermissionsEnum);
  await Promise.all(
    allPermissions.map((permission) =>
      prisma.permission.upsert({
        where: { code: permission },
        update: {
          name: permission,
          privateRole: permission === PermissionsEnum.owners_permissions,
        },
        create: {
          code: permission,
          name: permission,
          privateRole: permission === PermissionsEnum.owners_permissions,
          category: '',
        },
      }),
    ),
  );

  await prisma.role.update({
    where: { id: superAdminRole.id },
    data: {
      permissions: {
        set: allPermissions.map((permission) => ({ code: permission })),
      },
    },
  });

  const coachRole = await prisma.role.upsert({
    where: { name: 'COACH' },
    update: {},
    create: { name: 'COACH', arabicName: 'مدرب' },
  });

  const playerRole = await prisma.role.upsert({
    where: { name: 'PLAYER' },
    update: {},
    create: { name: 'PLAYER', arabicName: 'لاعب' },
  });

  const managerRole = await prisma.role.upsert({
    where: { name: 'MANAGER' },
    update: {},
    create: { name: 'MANAGER', arabicName: 'مدير' },
  });

  // Super Admin 1
  const superAdmin1Email = 'admin@sporttm.org';
  const existingAdmin1 = await prisma.user.findUnique({
    where: { email: superAdmin1Email },
  });

  if (!existingAdmin1) {
    const hashedPassword1 = await hash('Admin@12345', 10);
    const admin1 = await prisma.user.create({
      data: {
        name: 'Super Admin',
        roleId: superAdminRole.id,
        email: superAdmin1Email,
        civilNumber: 'SA001',
        nationality: 'Egypt',
        gender: 'MALE',
        password: hashedPassword1,
        tempPassword: false,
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
    const hashedPassword2 = await hash('SuperAdmin@2024', 10);
    const admin2 = await prisma.user.create({
      data: {
        name: 'System Administrator',
        roleId: superAdminRole.id,
        email: superAdmin2Email,
        civilNumber: 'SA002',
        nationality: 'Egypt',
        gender: 'MALE',
        password: hashedPassword2,
        tempPassword: false,
      },
    });
    console.log('✅ Super Admin 2 created:', admin2.email);
  } else {
    console.log('⚠️  Super Admin 2 already exists:', superAdmin2Email);
  }

  const sportsCount = await prisma.sport.count();
  if (sportsCount === 0) {
    await prisma.sport.createMany({
      data: [
        { name: 'Football', arabicName: 'كرة القدم', logo: '' },
        { name: 'Basketball', arabicName: 'كرة السلة', logo: '' },
        { name: 'Handball', arabicName: 'كرة اليد', logo: '' },
        { name: 'Volleyball', arabicName: 'كرة الطائرة', logo: '' },
        { name: 'Futsal', arabicName: 'خماسي', logo: '' },
      ],
    });
  }

  const clubsCount = await prisma.club.count();
  if (clubsCount === 0) {
    await prisma.club.createMany({
      data: [
        {
          name: 'Al Ahly SC',
          arabicName: 'النادي الاهلي',
          country: 'Egypt',
          location: 'Cairo',
          arabicLocation: 'القاهرة',
          logo: '',
        },
        {
          name: 'Zamalek SC',
          arabicName: 'نادي الزمالك',
          country: 'Egypt',
          location: 'Giza',
          arabicLocation: 'الجيزة',
          logo: '',
        },
        {
          name: 'Pyramids FC',
          arabicName: 'بيراميدز',
          country: 'Egypt',
          location: 'Cairo',
          arabicLocation: 'القاهرة',
          logo: '',
        },
        {
          name: 'Ismaily SC',
          arabicName: 'الاسماعيلي',
          country: 'Egypt',
          location: 'Ismailia',
          arabicLocation: 'الاسماعيلية',
          logo: '',
        },
        {
          name: 'Al Masry SC',
          arabicName: 'المصري',
          country: 'Egypt',
          location: 'Port Said',
          arabicLocation: 'بورسعيد',
          logo: '',
        },
        {
          name: 'Smouha SC',
          arabicName: 'سموحة',
          country: 'Egypt',
          location: 'Alexandria',
          arabicLocation: 'الاسكندرية',
          logo: '',
        },
        {
          name: 'ENPPI Club',
          arabicName: 'انبي',
          country: 'Egypt',
          location: 'Cairo',
          arabicLocation: 'القاهرة',
          logo: '',
        },
        {
          name: 'Al Mokawloon',
          arabicName: 'المقاولون العرب',
          country: 'Egypt',
          location: 'Cairo',
          arabicLocation: 'القاهرة',
          logo: '',
        },
        {
          name: 'Talaea El Gaish',
          arabicName: 'طلائع الجيش',
          country: 'Egypt',
          location: 'Cairo',
          arabicLocation: 'القاهرة',
          logo: '',
        },
        {
          name: 'El Gouna FC',
          arabicName: 'الجونة',
          country: 'Egypt',
          location: 'Hurghada',
          arabicLocation: 'الغردقة',
          logo: '',
        },
      ],
    });
  }

  const seasonsCount = await prisma.season.count();
  if (seasonsCount === 0) {
    await prisma.season.createMany({
      data: [
        {
          name: '2023/2024',
          startDate: makeDate(2023, 8, 1),
          endDate: makeDate(2024, 6, 30),
        },
        {
          name: '2024/2025',
          startDate: makeDate(2024, 8, 1),
          endDate: makeDate(2025, 6, 30),
        },
        {
          name: '2025/2026',
          startDate: makeDate(2025, 8, 1),
          endDate: makeDate(2026, 6, 30),
        },
      ],
    });
  }

  const sports = await prisma.sport.findMany();
  const clubs = await prisma.club.findMany();
  const seasons = await prisma.season.findMany();

  const teamsCount = await prisma.team.count();
  if (teamsCount === 0) {
    const now = new Date();
    const teamsData = clubs.slice(0, 10).flatMap((club, index) => {
      const sport = sports[index % sports.length];
      return [
        {
          clubId: club.id,
          sportId: sport.id,
          name: `${club.name} First Team`,
          arabicName: `${club.arabicName || club.name} - الفريق الاول`,
          logo: '',
          subscriptionStart: addDays(now, -365),
          subscriptionEnd: addDays(now, 365),
        },
        {
          clubId: club.id,
          sportId: sport.id,
          name: `${club.name} U21`,
          arabicName: `${club.arabicName || club.name} - تحت 21`,
          logo: '',
          subscriptionStart: addDays(now, -365),
          subscriptionEnd: addDays(now, 365),
        },
      ];
    });

    await prisma.team.createMany({ data: teamsData });
  }

  const hallsCount = await prisma.hall.count();
  if (hallsCount === 0) {
    const hallsData = clubs.map((club) => ({
      name: `${club.name} Hall`,
      location: club.location || 'Cairo',
      images: [],
      clubId: club.id,
    }));
    await prisma.hall.createMany({ data: hallsData });
  }

  const usersCount = await prisma.user.count();
  if (usersCount < 20) {
    const hashedPassword = await hash('Player@123', 10);
    const usersData = [] as any[];

    for (let i = 1; i <= 30; i += 1) {
      usersData.push({
        name: `Player ${i}`,
        arabicName: `لاعب ${i}`,
        roleId: playerRole.id,
        email: `player${i}@sporttm.org`,
        civilNumber: `P${String(i).padStart(3, '0')}`,
        nationality: 'Egypt',
        gender: i % 2 === 0 ? 'MALE' : 'FEMALE',
        password: hashedPassword,
        tempPassword: false,
      });
    }

    for (let i = 1; i <= 6; i += 1) {
      usersData.push({
        name: `Coach ${i}`,
        arabicName: `مدرب ${i}`,
        roleId: coachRole.id,
        email: `coach${i}@sporttm.org`,
        civilNumber: `C${String(i).padStart(3, '0')}`,
        nationality: 'Egypt',
        gender: 'MALE',
        password: hashedPassword,
        tempPassword: false,
      });
    }

    for (let i = 1; i <= 4; i += 1) {
      usersData.push({
        name: `Manager ${i}`,
        arabicName: `مدير ${i}`,
        roleId: managerRole.id,
        email: `manager${i}@sporttm.org`,
        civilNumber: `M${String(i).padStart(3, '0')}`,
        nationality: 'Egypt',
        gender: 'MALE',
        password: hashedPassword,
        tempPassword: false,
      });
    }

    await prisma.user.createMany({ data: usersData, skipDuplicates: true });
  }

  const teams = await prisma.team.findMany();
  const users = await prisma.user.findMany({
    where: { roleId: { in: [playerRole.id, coachRole.id, managerRole.id] } },
  });
  const halls = await prisma.hall.findMany();

  const teamUsersCount = await prisma.team.findMany({
    select: { id: true, users: { select: { id: true } } },
  });

  for (const team of teamUsersCount) {
    if (team.users.length === 0) {
      const assigned = users.slice(0, 8).map((user) => ({ id: user.id }));
      await prisma.team.update({
        where: { id: team.id },
        data: { users: { connect: assigned } },
      });
    }
  }

  const profilesCount = await prisma.profile.count();
  if (profilesCount === 0) {
    const profileData = users.slice(0, 15).map((user, index) => ({
      userId: user.id,
      passportNumber: `EGP-${100000 + index}`,
      address: 'Cairo, Egypt',
      arabicAddress: 'القاهرة، مصر',
      tshirtNumber: `${index + 1}`,
      position: index % 2 === 0 ? 'Forward' : 'Defender',
      playerStatus: PlayerStatus.PROFESSIONAL,
      birthLocation: 'Cairo',
    }));
    await prisma.profile.createMany({
      data: profileData,
      skipDuplicates: true,
    });
  }

  const regulationsCount = await prisma.regulationsAndLaws.count();
  if (regulationsCount === 0) {
    await prisma.regulationsAndLaws.createMany({
      data: seasons.slice(0, 2).map((season, index) => ({
        name: `Regulations ${index + 1}`,
        description: 'League regulations for the season',
        documents: [],
        seasonId: season.id,
      })),
    });
  }

  const leagueCount = await prisma.league.count();
  if (leagueCount === 0) {
    const leagueData = seasons.flatMap((season) =>
      teams.slice(0, 6).map((team, index) => ({
        seasonId: season.id,
        teamId: team.id,
        name: `Egypt League ${index + 1}`,
        arabicName: `الدوري المصري ${index + 1}`,
        location: 'Egypt',
        startDate: season.startDate,
        endDate: season.endDate,
      })),
    );
    await prisma.league.createMany({ data: leagueData });
  }

  const matchesCount = await prisma.match.count();
  if (matchesCount === 0) {
    const matchData = [] as any[];
    for (const season of seasons) {
      teams.slice(0, 8).forEach((team, index) => {
        const hall = halls[index % halls.length];
        for (let i = 0; i < 3; i += 1) {
          matchData.push({
            name: `Match ${season.name} ${team.name} #${i + 1}`,
            arabicName: `مباراة ${team.arabicName || team.name} ${i + 1}`,
            date: addDays(season.startDate, 14 * (i + 1)),
            matchLocation: 'LOCAL',
            opponent: `Opponent ${i + 1}`,
            resultType: 'WIN',
            score: '2-1',
            seasonId: season.id,
            teamId: team.id,
            hallId: hall?.id,
            documents: [],
          });
        }
      });
    }
    await prisma.match.createMany({ data: matchData });
  }

  const trainingCount = await prisma.trainingSession.count();
  if (trainingCount === 0) {
    const trainingData = teams.slice(0, 8).flatMap((team, index) =>
      seasons.slice(0, 2).map((season, idx) => ({
        name: `Training ${team.name} ${idx + 1}`,
        description: 'Regular training session',
        duration: 90,
        status: SessionStatus.SCHEDULED,
        startDate: addDays(season.startDate, 7 * (idx + 1)),
        endDate: addDays(season.startDate, 7 * (idx + 1) + 1),
        hallId: halls[index % halls.length].id,
        teamId: team.id,
        seasonId: season.id,
      })),
    );
    await prisma.trainingSession.createMany({ data: trainingData });
  }

  const timeTableCount = await prisma.timeTable.count();
  if (timeTableCount === 0) {
    const timeTables = teams.slice(0, 6).flatMap((team, index) =>
      seasons.slice(0, 2).map((season, idx) => ({
        name: `Timetable ${team.name} ${idx + 1}`,
        description: 'Weekly schedule',
        startDate: addDays(season.startDate, 3),
        documents: [],
        teamId: team.id,
        seasonId: season.id,
      })),
    );
    await prisma.timeTable.createMany({ data: timeTables });
  }

  const campsCount = await prisma.camp.count();
  if (campsCount === 0) {
    const campData = teams.slice(0, 6).flatMap((team, index) =>
      seasons.slice(0, 2).map((season, idx) => ({
        name: `Camp ${team.name} ${idx + 1}`,
        arabicName: `معسكر ${team.arabicName || team.name} ${idx + 1}`,
        description: 'Pre-season training camp',
        location: 'Cairo',
        startDate: addDays(season.startDate, 30),
        endDate: addDays(season.startDate, 37),
        documents: [],
        seasonId: season.id,
        teamId: team.id,
      })),
    );
    await prisma.camp.createMany({ data: campData });
  }

  const camps = await prisma.camp.findMany();
  const campTrainingsCount = await prisma.campTrainings.count();
  if (campTrainingsCount === 0 && camps.length > 0) {
    const campTrainings = camps.flatMap((camp, index) =>
      [1, 2].map((i) => ({
        name: `Camp Training ${i}`,
        description: 'Camp session',
        startDate: addDays(camp.startDate, i),
        duration: 90,
        campId: camp.id,
      })),
    );
    await prisma.campTrainings.createMany({ data: campTrainings });
  }

  const fitnessCount = await prisma.fitnessSchedule.count();
  if (fitnessCount === 0) {
    const fitnessData = users.slice(0, 12).map((user, index) => ({
      name: `Fitness Plan ${index + 1}`,
      description: 'Weekly fitness schedule',
      documents: [],
      startDate: addDays(new Date(), -10),
      endDate: addDays(new Date(), 20),
      weekDays: [WeekDays.SUNDAY, WeekDays.TUESDAY, WeekDays.THURSDAY],
      userId: user.id,
      seasonId: seasons[0]?.id,
      teamId: teams[index % teams.length].id,
    }));
    await prisma.fitnessSchedule.createMany({ data: fitnessData });
  }

  const contractsCount = await prisma.contract.count();
  if (contractsCount === 0) {
    const contractData = users.slice(0, 12).map((user, index) => ({
      userId: user.id,
      teamId: teams[index % teams.length].id,
      seasonId: seasons[index % seasons.length].id,
      totalDues: 20000 + index * 500,
      amountRecieved: 10000 + index * 200,
      documents: [],
    }));
    await prisma.contract.createMany({ data: contractData });
  }

  const contracts = await prisma.contract.findMany();
  const paymentsCount = await prisma.contractPayment.count();
  if (paymentsCount === 0 && contracts.length > 0) {
    const payments = contracts.flatMap((contract, index) =>
      [1, 2].map((i) => ({
        amount: 1500 + i * 200,
        paymentDate: addDays(new Date(), -i * 7),
        dateOfReceipt: addDays(new Date(), -i * 7),
        contractId: contract.id,
        documents: [],
        description: 'Monthly installment',
      })),
    );
    await prisma.contractPayment.createMany({ data: payments });
  }

  const penaltiesCount = await prisma.penalty.count();
  if (penaltiesCount === 0) {
    const admin = await prisma.user.findUnique({
      where: { email: superAdmin1Email },
    });
    const penaltiesData = users.slice(0, 15).map((user, index) => ({
      penaltyNumber: `PEN-${1000 + index}`,
      playground: 'Main Stadium',
      reason: `Late arrival ${index + 1}`,
      resolutionDate: addDays(new Date(), 3),
      fromDate: addDays(new Date(), -2),
      toDate: addDays(new Date(), 5),
      penaltyType:
        index % 3 === 0
          ? PenaltyType.SUSPENSIONS
          : index % 3 === 1
            ? PenaltyType.WARNING
            : PenaltyType.FINES,
      fineAmount: index % 3 === 2 ? 500 + index * 10 : 0,
      documents: [],
      userId: user.id,
      teamId: teams[index % teams.length].id,
      issuedById: admin?.id || users[0].id,
      seasonId: seasons[index % seasons.length].id,
      matchId: null,
    }));
    await prisma.penalty.createMany({ data: penaltiesData });
  }

  const injuriesCount = await prisma.injury.count();
  if (injuriesCount === 0) {
    const injuriesData = users.slice(0, 12).map((user, index) => ({
      injuryNumber: `INJ-${2000 + index}`,
      reason: 'Muscle strain',
      treatmentDuration: '2 weeks',
      treatmentCost: 500 + index * 20,
      fromDate: addDays(new Date(), -7),
      toDate: addDays(new Date(), 7),
      documents: [],
      severity: index % 2 === 0 ? Severity.MINOR : Severity.MODERATE,
      userId: user.id,
      seasonId: seasons[index % seasons.length].id,
      teamId: teams[index % teams.length].id,
      trainingSessionId: null,
      matchId: null,
      campId: null,
      fitnessScheduleId: null,
    }));
    await prisma.injury.createMany({ data: injuriesData });
  }

  const attendanceCount = await prisma.attendance.count();
  if (attendanceCount === 0) {
    const attendances = teams.slice(0, 6).map((team, index) => ({
      teamId: team.id,
      createdAt: new Date(),
      updatedAt: new Date(),
      attendanceLocation: 'Main Hall',
      date: new Date(),
      seasonId: seasons[index % seasons.length].id,
    }));
    await prisma.attendance.createMany({ data: attendances });
  }

  const attendanceRecords = await prisma.attendance.findMany();
  const attendanceOnUserCount = await prisma.attendanceOnUser.count();
  if (attendanceOnUserCount === 0 && attendanceRecords.length > 0) {
    const attendanceLinks = attendanceRecords.flatMap((attendance) =>
      users.slice(0, 6).map((user, index) => ({
        attendanceId: attendance.id,
        userId: user.id,
        status:
          index % 3 === 0
            ? AttendanceStatus.PRESENT
            : index % 3 === 1
              ? AttendanceStatus.EXCUSED
              : AttendanceStatus.ABSENT,
        checkInTime: new Date(),
        checkOutTime: new Date(),
      })),
    );
    await prisma.attendanceOnUser.createMany({ data: attendanceLinks });
  }

  const qrCodesCount = await prisma.attendanceQRCode.count();
  if (qrCodesCount === 0 && attendanceRecords.length > 0) {
    const qrData = attendanceRecords.slice(0, 4).flatMap((attendance, idx) =>
      users.slice(0, 4).map((user, index) => ({
        attendanceId: attendance.id,
        userId: user.id,
        checkInQRCode: `CHKIN-${idx}-${index}`,
        checkOutQRCode: `CHKOUT-${idx}-${index}`,
        checkInUsed: true,
        checkOutUsed: false,
      })),
    );
    await prisma.attendanceQRCode.createMany({ data: qrData });
  }

  const certificatesCount = await prisma.certificates.count();
  if (certificatesCount === 0) {
    await prisma.certificates.createMany({
      data: users.slice(0, 6).map((user, index) => ({
        name: `Medical Certificate ${index + 1}`,
        details: 'Fitness medical report',
        documents: [],
        userId: user.id,
      })),
    });
  }

  const notificationsCount = await prisma.notification.count();
  if (notificationsCount === 0) {
    await prisma.notification.createMany({
      data: users.slice(0, 8).map((user, index) => ({
        title: `Notification ${index + 1}`,
        body: 'Upcoming training session reminder',
        deepLink: '/training-session',
        topic: 'training',
        userId: user.id,
        readOrNot: false,
        eventDate: addDays(new Date(), 2),
      })),
    });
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
    await pool.end();
  });
