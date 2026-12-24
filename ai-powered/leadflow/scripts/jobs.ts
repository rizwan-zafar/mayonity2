import { processDueFollowups } from "../src/followup-service";
import { leadflowDb } from "../src/db";

async function main() {
  const results = await processDueFollowups();
  console.log(`Processed ${results.length} due follow-up(s).`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await leadflowDb.$disconnect();
  });
