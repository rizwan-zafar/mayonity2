/**
 * One-off: populate Web Development custom page content and FAQs from the legacy hard-coded page.
 * Run: node scripts/seed-web-development-page-content.js
 */
const fs = require("fs");
const path = require("path");
const { PrismaClient } = require("@prisma/client");

const bundle = JSON.parse(
  fs.readFileSync(path.join(__dirname, "../src/lib/web-development-page-fallback.json"), "utf8")
);

const prisma = new PrismaClient();

async function main() {
  const faqs = bundle.faqs.map((item, index) => ({
    ...item,
    sortOrder: index,
  }));

  const updated = await prisma.service.update({
    where: { slug: "web-development" },
    data: {
      useCustomPageLayout: true,
      pageContent: bundle.pageContent,
      faqs: JSON.stringify(faqs),
    },
    select: { id: true, slug: true },
  });

  console.log("Updated service:", updated);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());