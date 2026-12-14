import { mkdir, writeFile, copyFile } from "node:fs/promises";
import path from "node:path";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import sharp from "sharp";
import { PrismaClient } from "../src/generated/client";

const root = path.join(process.cwd(), "ai-powered/invoice-intake");
const sampleDir = path.join(root, "sample-invoices");
const dataDir = path.join(root, "data/uploads");

type InvoicePdf = {
  filename: string;
  supplier: string;
  abn: string;
  invoiceNo: string;
  invoiceDate: string;
  dueDate: string;
  rows: { desc: string; qty: string; unit: string; amount: string }[];
  subtotal: string;
  gst: string;
  total: string;
};

async function makeTaxInvoicePdf(spec: InvoicePdf) {
  const doc = await PDFDocument.create();
  const page = doc.addPage([612, 792]);
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const navy = rgb(0.06, 0.12, 0.24);

  page.drawRectangle({ x: 0, y: 720, width: 612, height: 72, color: navy });
  page.drawText("TAX INVOICE", { x: 50, y: 748, size: 22, font: bold, color: rgb(1, 1, 1) });
  page.drawText("(Fictional demo supplier)", { x: 50, y: 728, size: 9, font, color: rgb(0.85, 0.85, 0.85) });

  let y = 680;
  page.drawText(spec.supplier, { x: 50, y, size: 14, font: bold, color: navy });
  y -= 18;
  page.drawText(`ABN ${spec.abn}`, { x: 50, y, size: 11, font });
  y -= 28;
  page.drawText(`Invoice number: ${spec.invoiceNo}`, { x: 50, y, size: 11, font: bold });
  page.drawText(`Invoice date: ${spec.invoiceDate}`, { x: 320, y, size: 11, font });
  y -= 16;
  page.drawText(`Due date: ${spec.dueDate}`, { x: 320, y, size: 11, font });

  y -= 30;
  page.drawRectangle({ x: 50, y: y - 4, width: 512, height: 22, color: rgb(0.93, 0.94, 0.96) });
  page.drawText("Description", { x: 56, y, size: 10, font: bold });
  page.drawText("Qty", { x: 320, y, size: 10, font: bold });
  page.drawText("Unit", { x: 370, y, size: 10, font: bold });
  page.drawText("Amount", { x: 480, y, size: 10, font: bold });
  y -= 24;

  for (const row of spec.rows) {
    page.drawText(row.desc, { x: 56, y, size: 10, font });
    page.drawText(row.qty, { x: 320, y, size: 10, font });
    page.drawText(row.unit, { x: 370, y, size: 10, font });
    page.drawText(row.amount, { x: 480, y, size: 10, font });
    y -= 18;
  }

  y -= 16;
  const rx = 380;
  page.drawText(`Subtotal (ex GST)    $${spec.subtotal}`, { x: rx, y, size: 11, font });
  y -= 16;
  page.drawText(`GST 10%              $${spec.gst}`, { x: rx, y, size: 11, font });
  y -= 18;
  page.drawText(`TOTAL AUD            $${spec.total}`, { x: rx, y, size: 12, font: bold });

  const bytes = await doc.save();
  await writeFile(path.join(sampleDir, spec.filename), bytes);
}

async function makeInvoiceImage(filename: string, title: string, lines: string[]) {
  const width = 800;
  const height = 1100;
  const svg = `
<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="80" fill="#0f1f3d"/>
  <text x="40" y="52" fill="white" font-family="Arial" font-size="28" font-weight="bold">TAX INVOICE</text>
  <text x="40" y="78" fill="#ccc" font-family="Arial" font-size="12">Demo only — not a real business</text>
  <text x="40" y="130" fill="#0f1f3d" font-family="Arial" font-size="22" font-weight="bold">${title}</text>
  ${lines.map((l, i) => `<text x="40" y="${180 + i * 28}" fill="#333" font-family="Arial" font-size="18">${l}</text>`).join("")}
</svg>`;
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  await writeFile(path.join(sampleDir, filename), buf);
}

async function main() {
  process.env.INTAKE_DATABASE_URL =
    process.env.INTAKE_DATABASE_URL || `file:${path.join(root, "data/intake.db")}`;
  await mkdir(sampleDir, { recursive: true });
  await mkdir(dataDir, { recursive: true });

  await makeTaxInvoicePdf({
    filename: "sample-1-fake-widgets.pdf",
    supplier: "Fake Widgets Pty Ltd",
    abn: "51 824 753 556",
    invoiceNo: "INV-FW-1001",
    invoiceDate: "01/11/2025",
    dueDate: "30/11/2025",
    rows: [{ desc: "Professional services", qty: "2", unit: "150.00", amount: "300.00" }],
    subtotal: "300.00",
    gst: "30.00",
    total: "330.00",
  });

  await makeTaxInvoicePdf({
    filename: "sample-2-ocean-stationery.pdf",
    supplier: "Ocean Stationery (Demo)",
    abn: "53 004 085 616",
    invoiceNo: "OS-882",
    invoiceDate: "15/10/2025",
    dueDate: "14/11/2025",
    rows: [
      { desc: "A4 paper reams", qty: "10", unit: "8.00", amount: "80.00" },
      { desc: "Toner cartridge", qty: "1", unit: "40.00", amount: "40.00" },
    ],
    subtotal: "120.00",
    gst: "12.00",
    total: "132.00",
  });

  await makeTaxInvoicePdf({
    filename: "sample-3-bad-totals.pdf",
    supplier: "Wrong Totals Demo Ltd",
    abn: "51 824 753 556",
    invoiceNo: "BAD-1",
    invoiceDate: "01/09/2025",
    dueDate: "30/09/2025",
    rows: [{ desc: "Equipment hire", qty: "1", unit: "200.00", amount: "200.00" }],
    subtotal: "200.00",
    gst: "20.00",
    total: "999.00",
  });

  await makeTaxInvoicePdf({
    filename: "sample-6-consulting.pdf",
    supplier: "Harbour Consulting (Fake)",
    abn: "51 824 753 556",
    invoiceNo: "HC-77",
    invoiceDate: "20/08/2025",
    dueDate: "19/09/2025",
    rows: [{ desc: "Monthly retainer", qty: "1", unit: "500.00", amount: "500.00" }],
    subtotal: "500.00",
    gst: "50.00",
    total: "550.00",
  });

  await makeInvoiceImage("sample-4-catering.png", "Demo Catering Co", [
    "Invoice #CAT-441 · 05/12/2025",
    "Event catering · Qty 1 · $420.00",
    "Subtotal $420.00 · GST $42.00 · Total $462.00",
  ]);

  await makeInvoiceImage("sample-5-cleaning.png", "Sparkle Clean (Demo)", [
    "Invoice #SC-12 · 01/12/2025",
    "Office clean · $180.00 + GST $18.00",
    "Total $198.00 AUD",
  ]);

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
    await copyFile(path.join(sampleDir, name), path.join(dataDir, `seed-${name}`)).catch(() => {});
  }

  await db.$disconnect();
  console.log("Seed complete: sample files in", sampleDir);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});