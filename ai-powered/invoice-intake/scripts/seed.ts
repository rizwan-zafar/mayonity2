import { mkdir, writeFile, copyFile } from "node:fs/promises";
import path from "node:path";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { PrismaClient } from "../src/generated/client";

const root = path.join(process.cwd(), "ai-powered/invoice-intake");
const sampleDir = path.join(root, "sample-invoices");
const dataDir = path.join(root, "data/uploads");

async function makePdf(
  filename: string,
  lines: string[],
) {
  const doc = await PDFDocument.create();
  const page = doc.addPage([612, 792]);
  const font = await doc.embedFont(StandardFonts.Helvetica);
  let y = 750;
  for (const line of lines) {
    page.drawText(line, { x: 50, y, size: 12, font, color: rgb(0, 0, 0) });
    y -= 18;
  }
  const bytes = await doc.save();
  const out = path.join(sampleDir, filename);
  await writeFile(out, bytes);
  return out;
}

async function main() {
  process.env.INTAKE_DATABASE_URL =
    process.env.INTAKE_DATABASE_URL || `file:${path.join(root, "data/intake.db")}`;
  await mkdir(sampleDir, { recursive: true });
  await mkdir(dataDir, { recursive: true });

  await makePdf("sample-1-fake-widgets.pdf", [
    "FAKE WIDGETS PTY LTD",
    "ABN 51 824 753 556",
    "Tax Invoice INV-FW-1001",
    "Date 01/11/2025  Due 30/11/2025",
    "Consulting  1 x $300.00 = $300.00",
    "Subtotal $300.00  GST $30.00  Total $330.00",
  ]);

  await makePdf("sample-2-ocean-stationery.pdf", [
    "Ocean Stationery (Demo)",
    "ABN 53 004 085 616",
    "Invoice OS-882",
    "Subtotal $120.00 GST $12.00 Total $132.00",
  ]);

  await makePdf("sample-3-bad-totals.pdf", [
    "Wrong Totals Demo Ltd",
    "ABN 51 824 753 556",
    "Invoice BAD-1",
    "Subtotal $200.00 GST $20.00 Total $999.00",
  ]);

  await makePdf("sample-6-consulting.pdf", [
    "Harbour Consulting (Fake)",
    "Invoice HC-77 Total $550.00 inc GST",
  ]);

  const png1x1 =
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==";
  await writeFile(path.join(sampleDir, "sample-5-cleaning.png"), Buffer.from(png1x1, "base64"));

  const minimalJpeg = Buffer.from(
    "/9j/4AAQSkZJRgABAQEASABIAAD/2wBDAP//////////////////////////////////////////////////////////////////////////////////////2wBDAf//////////////////////////////////////////////////////////////////////////////////////wAARCAABAAEDAREAAhEBAxEB/8QAFwABAQEBAAAAAAAAAAAAAAAAAAUGB//EABUBAQEAAAAAAAAAAAAAAAAAAAAB/9oADAMBAAIQAxAAAAGoH//EABQQAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQEAAQUCf//EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQMBAT8Bf//EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQIBAT8Bf//EABQQAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQEABj8Cf//Z",
    "base64",
  );
  await writeFile(path.join(sampleDir, "sample-4-catering.jpg"), minimalJpeg);

  const db = new PrismaClient();
  await db.intakeSetting.upsert({
    where: { id: 1 },
    create: { id: 1 },
    update: {},
  });

  const samples = [
    "sample-1-fake-widgets.pdf",
    "sample-2-ocean-stationery.pdf",
    "sample-3-bad-totals.pdf",
  ];
  for (const name of samples) {
    const src = path.join(sampleDir, name);
    const dest = path.join(dataDir, `seed-${name}`);
    await copyFile(src, dest).catch(() => {});
  }

  await db.$disconnect();
  console.log("Seed complete: sample files in", sampleDir);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});