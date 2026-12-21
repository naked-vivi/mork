import "server-only";
import { PrismaNeon } from "@prisma/adapter-neon";
import { cache } from "react";
import { PrismaClient } from "@/generated/prisma/client";
import { getDatabaseEnv } from "@/app/_server/env";

export const getDb = cache(() => new PrismaClient({ adapter: new PrismaNeon({ connectionString: getDatabaseEnv().DATABASE_URL }) }));
