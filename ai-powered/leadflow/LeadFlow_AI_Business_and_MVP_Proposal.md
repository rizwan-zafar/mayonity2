# Mayonity LeadFlow AI
## Business Model & MVP Proposal
**Team discussion document | 23 December 2026**

---

## 1. Executive summary

**Mayonity LeadFlow AI** is a productised AI-powered enquiry management and lead follow-up service for small and medium-sized businesses. It helps businesses respond to enquiries promptly, qualify potential customers, organise leads, and follow up consistently—without requiring staff to monitor every channel all day.

The initial launch should focus on **Australian accounting and bookkeeping firms**, with website enquiries and email as the first supported channels. WhatsApp and additional integrations can follow after the first pilots validate demand.

**Core promise:** Never lose a potential customer because an enquiry was missed or left unanswered.

This is a business proposal and MVP plan, not a claim that the product has already been built or that revenue outcomes are guaranteed.

## 2. The problem

Small service businesses often receive enquiries through website forms and email, but their handling process can be inconsistent:

- Replies may be delayed during busy periods or outside office hours.
- Enquiries may remain buried in inboxes.
- Staff may forget to follow up.
- Business owners may have limited visibility into lead status.
- Repeated questions consume staff time.
- There may be no consistent process for identifying urgent or high-value enquiries.

The product addresses the operational process around enquiries. It should not promise that AI alone will convert leads or replace a human sales or service team.

## 3. Proposed solution

The system will:

1. Capture enquiries from supported channels.
2. Validate and store enquiry details.
3. Classify the enquiry by topic, urgency, and likely service fit.
4. Generate a draft or send an approved acknowledgement using business-provided information.
5. Ask relevant qualifying questions when configured.
6. Notify the business owner or assigned team member.
7. Schedule and send permitted follow-ups.
8. Stop automation when a customer replies, opts out, or a staff member takes over.
9. Provide a dashboard to manage leads and review conversations.

**Positioning:** Sell a *Lead Response & Follow-up System*, not merely an automated reply or chatbot.

## 4. Initial target market

### Recommended beachhead

**Australian accounting and bookkeeping firms**, initially small firms with a clear website enquiry process and a manageable number of incoming leads.

Reasons to test this segment:

- Enquiries can be valuable and often need a timely response.
- Firms commonly receive recurring questions about services and onboarding.
- A defined knowledge base can cover service descriptions, operating hours, onboarding steps, and contact processes.
- Mayonity can approach firms directly and learn about their current workflows before building niche-specific features.

### Other potential segments

| Segment | Potential use case | Priority after pilot |
|---|---|---|
| Digital and marketing agencies | Project and quotation enquiries | High |
| Cleaning companies | Service and quote requests | High |
| Property agencies | Property and viewing enquiries | Medium-high |
| Consultants | Discovery calls and consultation requests | Medium |
| Other professional services | General service enquiries | Medium |

Start with one niche for the first pilots. Do not market to every SME at once.

## 5. Product experience

### Customer journey

1. A customer submits a website form or emails the business.
2. The system creates a lead and links the message to a conversation.
3. AI classifies the enquiry and checks the business knowledge base.
4. The system sends an approved acknowledgement or routes a draft for human approval, depending on the client's settings.
5. The customer receives a clear next step or a relevant qualifying question.
6. The business owner receives a notification.
7. If the customer does not respond, the system may send a configured follow-up, subject to channel rules and consent.
8. The owner can take over at any time.

### Example

**Customer enquiry:** “I need help with my business tax return. Can someone contact me?”

**Possible acknowledgement:** “Thank you for contacting [Firm Name]. We’d be happy to have our team review your enquiry. Could you let us know whether you are a new or existing client? A team member will follow up with you.”

The AI must not provide tax, accounting, legal, or financial advice. It must not invent prices, deadlines, eligibility, or service commitments.

## 6. MVP scope

### Included in Version 1

| Capability | MVP requirement |
|---|---|
| Multi-business support | Multiple client businesses in one platform, with strict tenant isolation |
| Website enquiry form | Embeddable or client-site form with validation |
| Email intake | Connect a supported mailbox or receive forwarded enquiries |
| Lead creation | Store contact details, source, message, timestamp, and status |
| AI classification | Categorise enquiry, urgency, and likely service |
| AI response | Generate responses grounded in approved business information |
| Human approval | Configurable approval mode before sending |
| Email sending | Send acknowledgement and permitted follow-ups |
| Follow-up scheduler | Configure timing, limits, and stop conditions |
| Notifications | Alert owner/team about new or escalated leads |
| Lead dashboard | Search, filter, view, assign, and update leads |
| Conversation history | View inbound and outbound messages |
| Knowledge base | Manage services, FAQs, hours, locations, policies, and response rules |
| Audit trail | Record key actions, automation events, and handoffs |

### Deferred to Version 2

- WhatsApp Business Platform integration.
- Appointment scheduling.
- CRM integrations.
- Advanced analytics and conversion attribution.
- Additional email providers and communication channels.
- Self-service onboarding and billing automation.
- Custom reporting and team-level permissions beyond the MVP.

### Explicitly out of scope

- Training a custom AI model.
- Autonomous tax, accounting, legal, or financial advice.
- Unrestricted AI conversations without business rules.
- A mobile application.
- Complex enterprise CRM replacement.
- Guaranteed lead conversion or revenue uplift.

## 7. Core workflows

### Workflow A — New website enquiry

1. Receive form submission.
2. Validate required fields and apply spam/rate-limit checks.
3. Create lead and conversation.
4. Classify the enquiry using the business knowledge base.
5. Generate a response.
6. Apply the business's send mode: automatic for low-risk approved cases, or human approval.
7. Send the email acknowledgement if authorised.
8. Notify the business owner.
9. Log the action and update the lead status.

### Workflow B — New email enquiry

1. Receive email through a supported integration or forwarding address.
2. Identify sender, subject, body, and attachments metadata.
3. Match or create a lead.
4. Detect duplicate messages and thread updates.
5. Classify and draft a response.
6. Send or request approval based on settings.
7. Store the conversation and notify the owner.

### Workflow C — Follow-up

1. A follow-up becomes due.
2. Check that the lead is still eligible.
3. Confirm there has been no customer reply, opt-out, conversion, loss, or human takeover.
4. Check the channel's messaging rules and consent status.
5. Send the approved follow-up or request approval.
6. Record the result.
7. Stop after the configured maximum number of attempts.

### Workflow D — Human handoff

Trigger a handoff when:
- The AI is uncertain or lacks approved information.
- The customer asks for a person.
- The enquiry is sensitive, urgent, or a complaint.
- The customer requests a quote or commitment that requires staff approval.
- A configured risk or escalation rule is met.

When handed off, pause automated replies and notify the assigned team member with a concise conversation summary.

## 8. Lead statuses

Recommended statuses:

- New
- AI Responded
- Awaiting Customer
- Needs Human Review
- Qualified
- Converted
- Lost
- Closed

Statuses should be configurable only where necessary. The system must preserve a clear audit history when a status changes.

## 9. Dashboard requirements

### Overview
- New enquiries in selected period.
- Leads awaiting a response.
- Leads requiring human attention.
- Follow-ups due.
- Qualified and converted leads.
- Response-time trend.

### Leads
- Search and filter by date, status, source, and service.
- View lead details and conversation history.
- Assign an owner.
- Add internal notes.
- Change status.
- Pause or resume automation.

### Knowledge base
- Business profile and contact details.
- Services and service descriptions.
- FAQs and approved answers.
- Business hours and time zone.
- Locations and service areas.
- Pricing guidance, if the business chooses to provide it.
- Escalation rules and prohibited response topics.

### Settings
- Email connection and sender identity.
- Reply mode: draft/approval or automatic for approved categories.
- Follow-up timing and maximum attempts.
- Notification recipients.
- Business time zone.
- Consent and opt-out settings.
- Data retention and deletion controls.

## 10. Recommended technical architecture

| Layer | Suggested technology | Responsibility |
|---|---|---|
| Frontend | Next.js + TypeScript | Business dashboard and configuration |
| UI | Tailwind CSS + shadcn/ui | Consistent dashboard interface |
| Backend | Node.js + Express | API, webhooks, tenant rules, business logic |
| Database | MySQL + Prisma | Businesses, users, leads, messages, workflows |
| AI | OpenAI API | Classification, extraction, response drafting |
| Workflow orchestration | n8n or backend job queue | Scheduled and event-driven workflows |
| Email | Resend or supported Gmail/Microsoft integration | Inbound/outbound email |
| Hosting | VPS or managed cloud | Application, workers, database |
| Monitoring | Error tracking, logs, uptime checks | Reliability and debugging |

**Architecture recommendation:** Keep core product logic in the backend. Use n8n for orchestration where it reduces development effort, but do not make the product dependent on a large collection of fragile, manually configured workflows. For production follow-ups, use a durable job queue or scheduler with retries and idempotency.

### High-level flow

Customer channels → API/webhooks → validation and tenant resolution → database → AI classification and response generation → approval/send rules → email provider → conversation log and dashboard.

## 11. Initial data model

Minimum tables:

| Table | Key fields |
|---|---|
| businesses | id, name, timezone, status, created_at |
| users | id, business_id, email, role, status |
| leads | id, business_id, name, email, phone, source, status, assigned_user_id |
| conversations | id, business_id, lead_id, channel, status |
| messages | id, business_id, conversation_id, direction, content, provider_message_id, sent_at |
| knowledge_base_items | id, business_id, type, title, content, active |
| followups | id, business_id, lead_id, scheduled_at, status, attempt_number |
| integrations | id, business_id, provider, credential_reference, status |
| audit_logs | id, business_id, actor_id, action, entity_type, entity_id, created_at |

Use tenant-scoped foreign keys and enforce `business_id` checks on every read and write. Store secrets in a secrets manager or encrypted credential store; do not store raw API keys in ordinary application records.

## 12. AI behaviour and guardrails

The AI should:
- Use only the business's approved knowledge base and the customer's message.
- Clearly distinguish known facts from missing information.
- Ask one relevant question at a time when qualification is needed.
- Use the business's tone and approved language.
- Avoid making unapproved promises about price, availability, tax outcomes, deadlines, or eligibility.
- Escalate sensitive, complex, or uncertain cases.
- Avoid exposing internal prompts, credentials, or other customers' information.
- Produce structured output for classification and a separate response draft.

**Recommended output fields:** category, urgency, service_interest, summary, missing_information, confidence, escalation_required, response_draft.

Start with human approval as the default. Enable automatic sending only for well-tested, low-risk scenarios approved by the client.

## 13. Security, privacy, and compliance

The platform will process personal information. Build privacy and security into the MVP:

- Strict tenant isolation and role-based access.
- TLS in transit and encryption at rest where supported.
- Secure secret storage and key rotation.
- Input validation, spam protection, rate limiting, and webhook signature verification.
- Audit logs for access, sending, status changes, and handoffs.
- Configurable retention and deletion process.
- Backups and restore testing.
- Least-privilege access for staff and integrations.
- Clear privacy notice and data-processing terms.
- Do not use client enquiry data to train models without explicit permission and a lawful basis.

For Australian customers, obtain appropriate advice on the Privacy Act and Australian Privacy Principles where applicable, the Spam Act 2003 and consent/unsubscribe requirements, and cross-border data handling. Applicability depends on the business and circumstances; do not present this proposal as legal advice.

For WhatsApp in Version 2, follow Meta's current WhatsApp Business Platform policies, approved template requirements, opt-in rules, and customer-service window.

## 14. Pricing and revenue model

Proposed launch pricing in USD. Validate willingness to pay during discovery; these are hypotheses, not market averages.

| Package | Setup fee | Monthly fee | Scope |
|---|---:|---:|---|
| Starter | $250 | $49 | Website form, email acknowledgement, basic lead dashboard |
| AI Lead Management | $500 | $99 | AI classification, knowledge base, follow-ups, notifications, dashboard |
| Omnichannel | $800 | $199 | Higher-tier package including WhatsApp when released, channel workflows, and advanced reporting |

Third-party usage (AI, email, WhatsApp) should have transparent allowances and overage terms or be billed separately. Define support limits, number of mailboxes, enquiry volume, and onboarding scope in each package.

### Illustrative recurring revenue

| Active customers | Average monthly fee | Monthly recurring revenue |
|---:|---:|---:|
| 5 | $99 | $495 |
| 10 | $99 | $990 |
| 20 | $99 | $1,980 |
| 30 | $99 | $2,970 |
| 50 | $99 | $4,950 |

These figures are gross recurring revenue, not profit. They exclude setup fees, hosting, AI and messaging usage, payment fees, taxes, support, sales, and development costs.

## 15. Go-to-market plan

### First customer profile
- Small Australian accounting or bookkeeping firm.
- Has a website enquiry form or publishes an enquiry email.
- Receives regular new-client enquiries.
- Has a small team and no consistent lead follow-up process.
- Is willing to run a measured pilot.

### Acquisition channels
- Personalised email outreach.
- LinkedIn outreach to firm owners and practice managers.
- Google Maps and public business directories for prospect research.
- Referrals from web agencies and business consultants.
- A simple product demo on the Mayonity website.

### Discovery-first sales message

Subject: Quick question about how you manage new enquiries

Hi [First Name],

I came across [Company Name] and wanted to ask a quick question.

When someone submits an enquiry through your website or sends an email after business hours, how do you currently manage the response and follow-up?

I'm working on a simple enquiry management solution that helps small businesses respond faster, organise incoming leads and avoid missing potential clients.

I'm currently speaking with a few Australian businesses to understand their existing processes before finalising the solution.

Would you be open to sharing how your team currently handles this?

Regards,  
Rizwan  
Mayonity

### Initial 30-day validation targets

| Activity | Target |
|---|---:|
| Research suitable businesses | 100 |
| Send personalised outreach | 80 |
| Discovery conversations | 10 |
| Product demonstrations | 5 |
| Paid pilot customers | 2–3 |

These are activity targets, not guaranteed results. Track actual response and conversion rates.

## 16. Delivery and onboarding process

1. Discovery call to understand enquiry sources and current workflow.
2. Agree on scope, channels, response rules, and success measures.
3. Collect approved company information, FAQs, services, and escalation contacts.
4. Connect website form and email channel.
5. Configure tenant, users, permissions, and notification recipients.
6. Test sample enquiries, edge cases, duplicates, opt-outs, and handoffs.
7. Run in draft/approval mode.
8. Obtain client approval before enabling eligible automatic replies.
9. Monitor the pilot and review results.
10. Move to the agreed monthly plan and support process.

## 17. Three-week MVP delivery plan

Assumption: one experienced full-stack developer working full-time, with a restricted MVP scope.

| Timeline | Deliverables |
|---|---|
| Days 1–3 | Architecture, database, authentication, tenant isolation |
| Days 4–7 | Dashboard, lead management, website enquiry form |
| Days 8–11 | AI classification, response drafting, knowledge base |
| Days 12–14 | Email integration, notifications, follow-up scheduler |
| Days 15–17 | Audit trail, security, error handling, tests |
| Days 18–21 | Pilot setup, end-to-end testing, feedback fixes |

The schedule is an estimate. Provider approvals, email integration complexity, security review, and customer-specific requirements may extend it.

## 18. Estimated operating costs

Early pilot planning estimate per month:

| Expense | Planning estimate |
|---|---:|
| VPS hosting | $15–25 |
| AI API usage | $5–30 |
| Email provider | $0–20 |
| Monitoring and backups | $5–10 |
| **Indicative total** | **$25–85** |

This is not a vendor quote. It excludes development labour, payment fees, taxes, customer support, WhatsApp charges, and higher usage. Recalculate costs using actual pilot volume and provider pricing before setting final package limits.

## 19. Pilot success measures

Measure before and after deployment:

- Median time to first response.
- Percentage of enquiries receiving a response within the agreed target.
- Percentage of leads with complete contact details.
- Follow-ups due versus successfully completed.
- Number of leads requiring human handoff.
- Qualified enquiries and booked consultations.
- Customer complaints, incorrect replies, and opt-outs.
- Staff time spent on routine enquiry handling.

Do not claim improved conversion until the pilot data supports it. Agree on a baseline and reporting period with each pilot customer.

## 20. Risks and mitigations

| Risk | Mitigation |
|---|---|
| AI gives incorrect information | Ground replies in approved content; confidence threshold; human review |
| Unwanted or duplicate messages | Idempotency, send limits, stop conditions, opt-out checks |
| Email deliverability issues | Domain authentication, provider monitoring, sending limits |
| Customer data exposure | Tenant isolation, least privilege, encryption, audit logs |
| Integration failure | Retries, alerts, dead-letter handling, manual fallback |
| Low willingness to pay | Discovery interviews and paid pilots before expanding scope |
| Excessive customisation | Standard onboarding templates and clear package boundaries |
| Unclear ROI | Measure response and follow-up performance against a baseline |

## 21. Team decisions required

Before development begins, the team should approve:

1. **Business model:** Productised managed service, self-service SaaS, or hybrid.
2. **Deployment:** Shared multi-tenant platform or separate client deployments.
3. **Channels:** Website + email first, or WhatsApp in the first release.
4. **Initial niche:** Australian accounting firms, agencies, or broader service SMEs.
5. **Approval policy:** Draft-first by default, with limited automatic sending after testing.
6. **Pricing:** Validate proposed setup and monthly fees with prospects.
7. **Pilot criteria:** Identify two or three businesses and define measurable success.

### Recommended decisions

- Hybrid model: shared platform with Mayonity-managed onboarding.
- Shared multi-tenant architecture with strict tenant isolation.
- Website + email for Version 1.
- Australian accounting and bookkeeping firms as the first niche.
- Human approval by default; controlled automatic replies for approved low-risk cases.
- Aim for two or three paid pilot customers before investing in WhatsApp and broader SaaS features.

## 22. Final recommendation

Proceed with a focused MVP, not a large all-in-one SaaS platform.

The immediate objective is to validate three things:
1. Businesses have a meaningful enquiry response and follow-up problem.
2. They are willing to pay Mayonity to solve it.
3. The product can reliably handle routine enquiries while escalating everything that needs a human.

If two or three pilots demonstrate value, expand the platform with WhatsApp, scheduling, CRM integrations, and self-service onboarding.

**Mayonity LeadFlow AI — respond faster, follow up consistently, and manage every enquiry in one place.**
