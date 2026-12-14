import path from "node:path";
import { PrismaClient } from "./generated/client";

if (!process.env.INTAKE_DATABASE_URL) {
  process.env.INTAKE_DATABASE_URL = `file:${path.join(process.cwd(), "ai-powered/invoice-intake/data/intake.db")}`;
}

const globalForIntake = globalThis as unknown as { intakePrisma?: PrismaClient };

export const intakeDb =
  globalForIntake.intakePrisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForIntake.intakePrisma = intakeDb;
}