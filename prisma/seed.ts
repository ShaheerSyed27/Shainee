import { PrismaClient, MemberRole, NotificationType, ShiftSource } from "@prisma/client";
import { zonedTimeToUtc } from "date-fns-tz";

const prisma = new PrismaClient();
const DEFAULT_TZ = "Pacific/Auckland";

const owningColor = "#6366F1";
const partnerColor = "#F97316";

const toUtc = (localIso: string) => zonedTimeToUtc(localIso, DEFAULT_TZ);

async function upsertUsers() {
  const [alex, jamie] = await Promise.all([
    prisma.user.upsert({
      where: { email: "alex@demo.shiftsync" },
      update: { name: "Alex Rivers", timezone: DEFAULT_TZ },
      create: {
        email: "alex@demo.shiftsync",
        name: "Alex Rivers",
        timezone: DEFAULT_TZ,
      },
    }),
    prisma.user.upsert({
      where: { email: "jamie@demo.shiftsync" },
      update: { name: "Jamie Rivers", timezone: DEFAULT_TZ },
      create: {
        email: "jamie@demo.shiftsync",
        name: "Jamie Rivers",
        timezone: DEFAULT_TZ,
      },
    }),
  ]);

  return { alex, jamie };
}

async function upsertHousehold(ownerId: string) {
  return prisma.household.upsert({
    where: { inviteCode: "SEED-HOME" },
    update: {},
    create: {
      name: "Rivers Household",
      inviteCode: "SEED-HOME",
      timezone: DEFAULT_TZ,
      createdById: ownerId,
    },
  });
}

async function ensureMemberships(householdId: string, alexId: string, jamieId: string) {
  await Promise.all([
    prisma.householdMember.upsert({
      where: {
        householdId_userId: {
          householdId,
          userId: alexId,
        },
      },
      update: {
        role: MemberRole.owner,
        colorHex: owningColor,
      },
      create: {
        householdId,
        userId: alexId,
        role: MemberRole.owner,
        colorHex: owningColor,
      },
    }),
    prisma.householdMember.upsert({
      where: {
        householdId_userId: {
          householdId,
          userId: jamieId,
        },
      },
      update: {
        role: MemberRole.member,
        colorHex: partnerColor,
      },
      create: {
        householdId,
        userId: jamieId,
        role: MemberRole.member,
        colorHex: partnerColor,
      },
    }),
  ]);
}

async function seedTemplates(alexId: string, jamieId: string) {
  await Promise.all([
    prisma.template.upsert({
      where: {
        userId_title: {
          userId: alexId,
          title: "Night Shift",
        },
      },
      update: {
        defaultStartTime: "19:00",
        defaultEndTime: "07:00",
        defaultTag: "Night",
      },
      create: {
        userId: alexId,
        title: "Night Shift",
        defaultStartTime: "19:00",
        defaultEndTime: "07:00",
        defaultTag: "Night",
      },
    }),
    prisma.template.upsert({
      where: {
        userId_title: {
          userId: jamieId,
          title: "Day Shift",
        },
      },
      update: {
        defaultStartTime: "07:00",
        defaultEndTime: "15:00",
        defaultTag: "Day",
      },
      create: {
        userId: jamieId,
        title: "Day Shift",
        defaultStartTime: "07:00",
        defaultEndTime: "15:00",
        defaultTag: "Day",
      },
    }),
  ]);
}

async function seedShifts(householdId: string, alexId: string, jamieId: string) {
  await prisma.shift.deleteMany({ where: { householdId } });

  const shifts = [
    {
      title: "Medical Night",
      userId: alexId,
      tag: "Night",
      start: toUtc("2024-03-31T19:00:00"),
      end: toUtc("2024-04-01T07:00:00"),
      location: "Auckland Central",
      notes: "High acuity ward",
      source: ShiftSource.manual,
    },
    {
      title: "Emergency Cover",
      userId: jamieId,
      tag: "Day",
      start: toUtc("2024-04-01T08:00:00"),
      end: toUtc("2024-04-01T16:00:00"),
      location: "Waitemata",
      notes: "ED desk",
      source: ShiftSource.manual,
    },
    {
      title: "Night Stretch (DST)",
      userId: jamieId,
      tag: "Night",
      start: toUtc("2024-04-06T19:00:00"),
      end: toUtc("2024-04-07T07:00:00"),
      location: "North Shore",
      notes: "Crosses NZ DST fallback",
      source: ShiftSource.manual,
    },
  ];

  await prisma.shift.createMany({
    data: shifts.map((shift) => ({
      householdId,
      localTz: DEFAULT_TZ,
      isAllDay: false,
      ...shift,
    })),
  });
}

async function seedNotificationPreferences(alexId: string, jamieId: string) {
  await Promise.all([
    prisma.notificationPreference.upsert({
      where: {
        userId_type: {
          userId: alexId,
          type: NotificationType.weeklyReminder,
        },
      },
      update: {
        enabled: true,
        schedule: "0 18 * * 5",
        quietHoursStart: "21:30",
        quietHoursEnd: "06:30",
      },
      create: {
        userId: alexId,
        type: NotificationType.weeklyReminder,
        enabled: true,
        schedule: "0 18 * * 5",
        quietHoursStart: "21:30",
        quietHoursEnd: "06:30",
      },
    }),
    prisma.notificationPreference.upsert({
      where: {
        userId_type: {
          userId: jamieId,
          type: NotificationType.freeSlotAlert,
        },
      },
      update: {
        enabled: true,
        schedule: "0 8 * * *",
        quietHoursStart: "22:00",
        quietHoursEnd: "07:00",
      },
      create: {
        userId: jamieId,
        type: NotificationType.freeSlotAlert,
        enabled: true,
        schedule: "0 8 * * *",
        quietHoursStart: "22:00",
        quietHoursEnd: "07:00",
      },
    }),
  ]);
}

async function seedAvailabilityCache(householdId: string) {
  const weekStart = toUtc("2024-04-01T00:00:00");

  await prisma.availabilityCache.upsert({
    where: {
      householdId_weekStartUtc: {
        householdId,
        weekStartUtc: weekStart,
      },
    },
    update: {
      freeBlocks: [
        {
          startUtc: toUtc("2024-04-02T18:00:00").toISOString(),
          endUtc: toUtc("2024-04-02T21:00:00").toISOString(),
          members: ["alex", "jamie"],
          minutes: 180,
        },
        {
          startUtc: toUtc("2024-04-05T17:30:00").toISOString(),
          endUtc: toUtc("2024-04-05T21:00:00").toISOString(),
          members: ["alex", "jamie"],
          minutes: 210,
        },
      ],
    },
    create: {
      householdId,
      weekStartUtc: weekStart,
      freeBlocks: [
        {
          startUtc: toUtc("2024-04-02T18:00:00").toISOString(),
          endUtc: toUtc("2024-04-02T21:00:00").toISOString(),
          members: ["alex", "jamie"],
          minutes: 180,
        },
      ],
    },
  });
}

async function main() {
  const { alex, jamie } = await upsertUsers();
  const household = await upsertHousehold(alex.id);
  await ensureMemberships(household.id, alex.id, jamie.id);
  await seedTemplates(alex.id, jamie.id);
  await seedShifts(household.id, alex.id, jamie.id);
  await seedNotificationPreferences(alex.id, jamie.id);
  await seedAvailabilityCache(household.id);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error("Seed failed", error);
    await prisma.$disconnect();
    process.exit(1);
  });
