export const dynamic = "force-dynamic";

import { leadflowDb } from "@ai-powered/leadflow/db";
import { requireVisitorBusiness } from "@ai-powered/leadflow/sandbox";
import { KnowledgeForm } from "@ai-powered/leadflow/components/KnowledgeForm";

export default async function KnowledgePage() {
  const ctx = await requireVisitorBusiness();
  const items = ctx
    ? await leadflowDb.knowledgeItem.findMany({
        where: { businessId: ctx.business.id },
        orderBy: [{ type: "asc" }, { title: "asc" }],
      })
    : [];

  return (
    <div className="lf-page space-y-5">
      <div className="space-y-2">
        <p className="lf-kicker">Approved facts</p>
        <h1 className="text-3xl">Knowledge base</h1>
        <p className="lf-lead text-sm">
          Replies are drafted only from this approved information. Keep tax, legal, and pricing promises
          out of automated answers.
        </p>
      </div>
      <KnowledgeForm
        initial={items.map((item) => ({
          id: item.id,
          type: item.type,
          title: item.title,
          content: item.content,
          active: item.active,
        }))}
      />
    </div>
  );
}
