# LeadFlow — manual acceptance

1. Set `LEADFLOW_ENABLED=true`, push, and seed.
2. Open `/leadflow` — Customer view shows the Harbour & Co website form and messages.
3. Submit a dummy enquiry — the customer thread opens and waits for a reply. Pending drafts stay hidden.
4. Switch to Owner — `/leadflow/owner` overview cards and sample leads load.
5. Open the lead, approve the draft — owner conversation shows a sent outbound message.
6. Switch back to Customer — the same thread now shows the sent reply.
7. Simulate an inbound email from Owner Inbox — lead is matched or created.
8. Simulate “talk to a person” — status becomes Needs Human Review and automation pauses.
9. Change status, add a note, pause/resume automation, opt out — audit trail records the actions.
10. Edit knowledge base and settings — later drafts use the updated firm information.
11. A second browser does not see the first browser’s new leads.
12. `/` and `/intake` still load. After `REMOVAL.md`, `/` still loads.
