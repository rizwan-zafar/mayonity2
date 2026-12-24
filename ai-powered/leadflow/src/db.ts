import { mkdirSync } from "node:fs";
import path from "node:path";
import { PrismaClient } from "./generated/client";

function canonicalLeadflowDbPath(): string {
  return path.join(process.cwd(), "ai-powered/leadflow/data/leadflow.db");
}

export function resolveLeadflowDatabaseUrl(): string {
  const raw = process.env.LEADFLOW_DATABASE_URL?.trim();
  let filePath = canonicalLeadflowDbPath();

  if (raw?.startsWith("file:")) {
    const relativeOrAbsolute = raw.slice("file:".length).trim();
    if (path.isAbsolute(relativeOrAbsolute)) {
      filePath = relativeOrAbsolute;
    }
  }

  mkdirSync(path.dirname(filePath), { recursive: true });
  return `file:${filePath}`;
}

const leadflowDatabaseUrl = resolveLeadflowDatabaseUrl();
process.env.LEADFLOW_DATABASE_URL = leadflowDatabaseUrl;

type LeadflowGlobal = {
  leadflowPrisma?: PrismaClient;
  leadflowPrismaUrl?: string;
};

const globalForLeadflow = globalThis as unknown as LeadflowGlobal;

function createClient() {
  return new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });
}

export const leadflowDb =
  globalForLeadflow.leadflowPrismaUrl === leadflowDatabaseUrl && globalForLeadflow.leadflowPrisma
    ? globalForLeadflow.leadflowPrisma
    : createClient();

if (process.env.NODE_ENV !== "production") {
  globalForLeadflow.leadflowPrisma = leadflowDb;
  globalForLeadflow.leadflowPrismaUrl = leadflowDatabaseUrl;
}
