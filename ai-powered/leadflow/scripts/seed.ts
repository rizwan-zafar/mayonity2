import { ensureTemplateBusiness } from "../src/template";
import { leadflowDb } from "../src/db";

async function main() {
  const template = await ensureTemplateBusiness();
  console.log(`LeadFlow template ready: ${template.name} (${template.id})`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await leadflowDb.$disconnect();
  });
