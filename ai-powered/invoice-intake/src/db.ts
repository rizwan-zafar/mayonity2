import { mkdirSync } from "node:fs";
import path from "node:path";
import { PrismaClient } from "./generated/client";

/** SQLite paths in .env are relative to repo root; Prisma needs a stable absolute file: URL. */
export function resolveIntakeDatabaseUrl(): string {
  const raw = process.env.INTAKE_DATABASE_URL?.trim();
  let filePath = path.join(process.cwd(), "ai-powered/invoice-intake/data/intake.db");

  if (raw?.startsWith("file:")) {
    const relativeOrAbsolute = raw.slice("file:".length).trim();
    filePath = path.isAbsolute(relativeOrAbsolute)
      ? relativeOrAbsolute
      : path.resolve(process.cwd(), relativeOrAbsolute);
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