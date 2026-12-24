export const dynamic = "force-dynamic";

import { requireVisitorBusiness } from "@ai-powered/leadflow/sandbox";
import { SettingsForm } from "@ai-powered/leadflow/components/SettingsForm";

export default async function SettingsPage() {
  const ctx = await requireVisitorBusiness();
  if (!ctx) {
    return (
      <div className="lf-page">
        <p>Please reload the page to start the demo sandbox.</p>
      </div>
    );
  }
  return (
    <div className="lf-page lf-page-narrow space-y-5">
      <div>
        <p className="lf-kicker">Firm controls</p>
        <h1 className="text-3xl">Settings</h1>
        <p className="lf-lead mt-2 text-sm">
          These controls apply only to this browser sandbox. Demo follow-up delays are shortened.
        </p>
      </div>
      <SettingsForm
        initial={{
          name: ctx.business.name,
          timezone: ctx.business.timezone,
          contactEmail: ctx.business.contactEmail,
          contactPhone: ctx.business.contactPhone,
          replyMode: ctx.business.replyMode,
          followupDelayMinutes: ctx.business.followupDelayMinutes,
          followupMaxAttempts: ctx.business.followupMaxAttempts,
          notifyEmail: ctx.business.notifyEmail,
          consentRequired: ctx.business.consentRequired,
          retentionDays: ctx.business.retentionDays,
        }}
      />
    </div>
  );
}
