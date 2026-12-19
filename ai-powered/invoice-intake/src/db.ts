import { mkdirSync } from "node:fs";
import path from "node:path";
import { PrismaClient } from "./generated/client";

function canonicalIntakeDbPath(): string {
  return path.join(process.cwd(), "ai-powered/invoice-intake/data/intake.db");
}

/**
 * SQLite paths in .env are relative to repo root.
 * `file:../data/intake.db` is used by Prisma CLI scripts (relative to the schema folder) — map it to the same file.
 */
export function resolveIntakeDatabaseUrl(): string {
  const raw = process.env.INTAKE_DATABASE_URL?.trim();
  let filePath = canonicalIntakeDbPath();

  if (raw?.startsWith("file:")) {
    const relativeOrAbsolute = raw.slice("file:".length).trim();
    if (path.isAbsolute(relativeOrAbsolute)) {
      filePath = relativeOrAbsolute;
    } else {
      const normalized = relativeOrAbsolute.replace(/\\/g, "/");
      if (normalized === "../data/intake.db") {
        filePath = canonicalIntakeDbPath();
      } else {
        filePath = path.resolve(process.cwd(), relativeOrAbsolute);
      }
    }
  }

  mkdirSync(path.dirname(filePath), { recursive: true });
  return `file:${filePath}`;
}

const intakeDatabaseUrl = resolveIntakeDatabaseUrl();
process.env.INTAKE_DATABASE_URL = intakeDatabaseUrl;

type IntakeGlobal = {
  intakePrisma?: PrismaClient;
  intakePrismaUrl?: string;
};

const globalForIntake = globalThis as unknown as IntakeGlobal;

function createClient() {
  return new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });
}

export const intakeDb =
  globalForIntake.intakePrismaUrl === intakeDatabaseUrl && globalForIntake.intakePrisma
    ? globalForIntake.intakePrisma
    : createClient();

if (process.env.NODE_ENV !== "production") {
  globalForIntake.intakePrisma = intakeDb;
  globalForIntake.intakePrismaUrl = intakeDatabaseUrl;
}