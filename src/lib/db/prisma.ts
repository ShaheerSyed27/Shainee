import { PrismaClient } from "@prisma/client";

import { isDevelopment } from "@/lib/env/server";

declare global {
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined;
}

const prismaSingleton =
  globalThis.prisma ??
  new PrismaClient({
    log: isDevelopment ? ["error", "warn"] : ["error"],
  });

if (isDevelopment) {
  globalThis.prisma = prismaSingleton;
}

export const prisma = prismaSingleton;
