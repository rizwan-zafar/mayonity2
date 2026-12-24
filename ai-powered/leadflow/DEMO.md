# LeadFlow demo checklist

## Before a sales call

1. `npm run db:leadflow:push` and `npm run db:leadflow:seed`
2. Set `LEADFLOW_ENABLED=true`
3. For live drafts: `GEMINI_API_KEY` and unset `LEADFLOW_AI_MODE` (or set it to `live`)
4. For offline / CI: `LEADFLOW_AI_MODE=mock`

## 5-minute live script

1. Open `/leadflow` in **Customer** view and show the Harbour & Co website
2. Submit: “I need help with my business tax return. Can someone contact me?”
3. Stay on the customer thread and show that the reply is waiting
4. Switch to **Owner**, open the new lead, edit the draft if needed, approve it
5. Switch back to **Customer** and show the sent reply
6. On Owner, open Inbox and simulate “Please call me” — show human handoff
7. Click **Process due follow-ups** after the demo delay, or wait two minutes
8. Mention: this working example never sends real email and never gives tax advice

Each browser gets a private sandbox. A second browser will not see the first visitor’s leads.
