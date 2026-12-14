import path from "node:path";
import { PrismaClient } from "../src/generated/client";
import { deleteStoredFile } from "../src/files";

async function main() {
  const root = path.join(process.cwd(), "ai-powered/invoice-intake");
  process.env.INTAKE_DATABASE_URL =
    process.env.INTAKE_DATABASE_URL || `file:${path.join(root, "data/intake.db")}`;
  const db = new PrismaClient();
  const settings = await db.intakeSetting.findUnique({ where: { id: 1 } });
  const days = settings?.retentionDays ?? 90;
  const cutoff = new Date(Date.now() - days * 86400_000);

  const files = await db.intakeFile.findMany({
    where: { deletedAt: null, createdAt: { lt: cutoff } },
  });

  for (const file of files) {
    await deleteStoredFile(file.storagePath);
    await db.intakeFile.update({ where: { id: file.id }, data: { deletedAt: new Date() } });
  }

  console.log(`Retention: marked ${files.length} file(s) deleted (>${days} days).`);
  await db.$disconnect();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});