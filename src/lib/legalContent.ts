export type LegalBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "table"; headers: string[]; rows: string[][] };

export type LegalDoc = {
  slug: string;
  title: string;
  description: string;
  updated?: string;
  blocks: LegalBlock[];
};

export const LEGAL_LINKS: { href: string; label: string }[] = [
  { href: "/legal/privacy", label: "Privacy Policy" },
  { href: "/legal/security", label: "Security" },
  { href: "/legal/terms", label: "Terms of Service" },
  { href: "/legal/cookies", label: "Cookie Policy" },
  { href: "/legal/refund", label: "Refund Policy" },
  { href: "/legal/acceptable-use", label: "Acceptable Use" },
  { href: "/legal/messaging-consent", label: "Messaging Consent" },
  { href: "/legal/ai-transparency", label: "AI Transparency" },
  { href: "/legal/meta-integration", label: "Meta Integration" },
  { href: "/legal/dpa", label: "Data Processing Agreement" },
  { href: "/legal/data-deletion", label: "Data Deletion" },
  { href: "/legal/imprint", label: "Legal Notice" },
];

export const LEGAL_DOCS: LegalDoc[] = [
  {
    slug: "privacy",
    title: "Privacy Policy",
    description:
      "How ArQonnect collects, uses, shares and protects personal information for business customers and end-users.",
    updated: "2026-10-19",
    blocks: [
      {
        type: "p",
        text: 'This Privacy Policy explains how ArQonnect (operating the ArQonnect service, "ArQonnect", "we", "us") collects, uses, shares and protects personal information of (a) business customers who subscribe to ArQonnect and (b) end-users who interact with our customers\' WhatsApp, Instagram and Messenger accounts via ArQonnect.',
      },
      {
        type: "p",
        text: "It applies to https://arqonnect.io, all subdomains (including https://app.arqonnect.io and https://api.arqonnect.io), our APIs, webhooks, and any messaging service we provide on behalf of a customer business.",
      },
      { type: "h2", text: "1. Who we are" },
      {
        type: "ul",
        items: [
          "Legal entity: M/S ArQonnect (operating from Lahore, Pakistan)",
          "Country of operation: Pakistan",
          "Registered address: HOUSE NO 691-A1 Haider Road Township, Lahore, Punjab 54000, Pakistan",
          "Website: https://arqonnect.io",
          "App: https://app.arqonnect.io",
          "API: https://api.arqonnect.io",
          "Demo & sales: demo@arqonnect.io",
          "Product support: support@arqonnect.io",
          "General contact: info@arqonnect.io",
          "Privacy / compliance: Compliance@arqonnect.io",
        ],
      },
      { type: "h2", text: "2. Data we collect" },
      { type: "h3", text: "2.1 From business customers (account holders)" },
      {
        type: "ul",
        items: [
          "Account data: name, work email, organization name, job title, phone number (optional).",
          "Authentication data: handled by our authentication provider. We store only the resulting user ID and email; passwords are never sent to our servers.",
          "Billing data: handled by Paddle (our PCI-DSS-compliant Merchant of Record). We store limited metadata such as the last 4 digits of the card (if provided), the billing country, and the subscription status only. Full card numbers are not stored on ArQonnect servers.",
          "Usage data: login timestamps, dashboard pages visited, features toggled, conversation volume, AI token spend.",
          "Integration credentials: Channel-provider API keys and Meta Business credentials you paste into the dashboard. These are encrypted at rest with AES-256-GCM and decrypted only at the moment of an outbound API call.",
          "Knowledge-base content: documents, FAQs and policies you upload to ground your AI agent.",
        ],
      },
      { type: "h3", text: "2.2 From end-users (your customers' customers)" },
      {
        type: "ul",
        items: [
          "Conversation data: the messages, media (images, voice notes, documents) and metadata exchanged on WhatsApp / Instagram / Messenger between an end-user and the business they contacted.",
          "Messaging account data: phone number (E.164), display name and channel-specific user ID.",
          "Technical data: IP address of the channel webhook callback, provider message IDs, timestamps.",
        ],
      },
      { type: "h3", text: "2.3 From visitors to our website" },
      {
        type: "p",
        text: "Functional cookies for sign-in and theme preference. Where enabled in production, optional website analytics may load for aggregated traffic measurement. See our Cookie Policy for current categories and how to opt out.",
      },
      { type: "h2", text: "3. Why we collect it (purpose & legal basis)" },
      {
        type: "p",
        text: "For each category we identify a purpose and the GDPR Art. 6 legal basis we rely on.",
      },
      {
        type: "table",
        headers: ["Data", "Purpose", "Legal basis"],
        rows: [
          ["Account data", "Provision and operate your account", "Contract"],
          ["Billing data", "Process subscription payments, issue invoices", "Contract"],
          [
            "Usage data",
            "Monitor system health, prevent abuse, improve features",
            "Legitimate interest",
          ],
          [
            "Conversation data",
            "Route messages, generate AI replies, enable human handoff",
            "Contract (with the business) / consent collected by the business from the end-user",
          ],
          [
            "Integration credentials",
            "Connect to channel providers and send messages",
            "Contract",
          ],
          ["Technical data", "Security monitoring, fraud prevention", "Legitimate interest"],
          ["Knowledge-base content", "Ground AI responses in your own materials", "Contract"],
          ["Marketing emails", "Notify you about product updates", "Consent (opt-in only)"],
        ],
      },
      { type: "h2", text: "4. How we use Meta Platform data" },
      {
        type: "p",
        text: "This section governs all data we obtain from the Meta APIs (WhatsApp Business API, Instagram Messaging API, Messenger Platform).",
      },
      {
        type: "p",
        text: "ArQonnect uses data obtained from Meta platforms solely to provide the services described in our Terms. We do not use Meta Platform Data to:",
      },
      {
        type: "ul",
        items: [
          "train consumer AI models;",
          "serve advertisements;",
          "build user profiles for advertising;",
          "share with third parties for marketing purposes.",
        ],
      },
      {
        type: "p",
        text: "Meta Platform Data is used only to: (1) route messages between businesses and their customers, (2) power customer-authorized AI-assisted replies grounded in that business's knowledge base, (3) provide conversation analytics to the business account holder, and (4) enable human-agent handoff when the AI cannot resolve a query or escalation is requested. The WhatsApp customer-care 24-hour messaging window is WhatsApp-specific; Instagram and Messenger follow their own entry points and messaging windows. Data obtained from Meta APIs is not combined with data from other sources for advertising or profiling purposes. Meta is an independent platform provider, not an ArQonnect sub-processor.",
      },
      { type: "h2", text: "5. AI disclosure" },
      {
        type: "p",
        text: "ArQonnect provides AI-powered messaging agents that interact with end-users on behalf of businesses. These agents use large-language-model (LLM) inference and retrieval-augmented generation (RAG) over customer-provided FAQs and documents. End-users may therefore be communicating with an AI rather than a human representative. Where EU AI Act transparency rules apply (and as a product default), the first AI reply in a conversation includes a clear notice that the assistant is automated, unless the AI nature is already obvious from the channel context. Human support agents are available and will take over when the AI cannot resolve a query or when escalation is requested. See /legal/ai-transparency for limitations and data handling. ArQonnect does not offer voice cloning of real people or deceptive impersonation tools.",
      },
      { type: "h2", text: "6. Data retention" },
      {
        type: "p",
        text: "We tie every retention period to a specific purpose, in line with GDPR Art. 5(1)(e) (storage limitation). When the purpose ends or the limit is reached, data is deleted.",
      },
      {
        type: "ul",
        items: [
          "Account data: retained for the duration of your active subscription. Deleted within 30 days of account closure, cancellation, or a verified deletion request — whichever comes first.",
          "Conversation data: retained for the duration of your active subscription so the AI agent has the context it needs to reply. Upon account closure or cancellation, all conversation data is permanently deleted within 30 days. You can request earlier deletion at any time by emailing Compliance@arqonnect.io. Inactive conversations within an active account may be moved to cold storage after 90 days of no activity.",
          "Platform logs (technical): up to 90 days, then deleted.",
          "Backups: encrypted database backups are retained for 30 days, then overwritten.",
        ],
      },
      { type: "h2", text: "7. Storage & security" },
      {
        type: "ul",
        items: [
          "Managed cloud database hosting in Asia-Pacific by default.",
          "Encrypted object storage for media (private access, signed URLs only).",
          "TLS 1.2+ in transit everywhere.",
          "AES-256-GCM at rest for all integration credentials and model API keys.",
          "Role-based access control with separation between platform staff and business users; enforced 2FA for staff.",
          "Per-tenant data isolation enforced in every database query.",
          "Regular vulnerability scans; responsible disclosure at Compliance@arqonnect.io.",
        ],
      },
      { type: "h2", text: "8. Sub-processors" },
      {
        type: "p",
        text: "We share the minimum personal information necessary with carefully selected service providers that help us operate ArQonnect. The table below is our current public list of sub-processors (legal entity names and typical data). Meta Platforms (WhatsApp, Instagram, Messenger) is an independent platform provider for customer messaging — not an ArQonnect sub-processor; see section 4. We notify customers in writing before adding or replacing a sub-processor that materially changes how their data is handled.",
      },
      {
        type: "table",
        headers: ["Sub-processor", "Role", "Typical data processed"],
        rows: [
          [
            "Amazon Web Services (AWS)",
            "Cloud hosting & infrastructure",
            "Application hosting, object storage for media, logs, encrypted backups",
          ],
          [
            "Clerk, Inc.",
            "Authentication",
            "Account email, session tokens, sign-in metadata",
          ],
          [
            "Supabase, Inc. / managed PostgreSQL",
            "Database",
            "Customer data, conversation history, configuration",
          ],
          [
            "OpenAI, L.L.C. and/or Anthropic, PBC (as configured)",
            "AI inference",
            "Prompts, retrieved knowledge snippets, generated replies (no training on your data unless you opt in elsewhere)",
          ],
          [
            "Resend, Inc. (or equivalent transactional email)",
            "Email delivery",
            "Recipient address, message content for product and account emails",
          ],
          [
            "Paddle.com Market Ltd / Paddle",
            "Billing (Merchant of Record)",
            "Payment method tokens, billing address, tax IDs, invoice metadata",
          ],
          [
            "Functional Software, Inc. (Sentry), where enabled",
            "Error monitoring",
            "Stack traces, request metadata, pseudonymous user IDs",
          ],
          [
            "Google LLC (Google Analytics 4, consent-gated) and Ahrefs Pte. Ltd.",
            "Website analytics (optional, marketing site)",
            "Aggregated page views, device/browser type, referrer, SEO traffic signals",
          ],
        ],
      },
      {
        type: "p",
        text: "WhatsApp, Instagram, and Messenger message routing uses Meta's Business Messaging APIs under your Meta account. Meta processes message content as an independent platform provider; it is not listed as an ArQonnect sub-processor in the table above.",
      },
      { type: "h2", text: "9. International transfers" },
      {
        type: "p",
        text: "Where personal data is transferred outside your country (for example from the EU/UK to the United States), we rely on the European Commission's Standard Contractual Clauses (SCCs) or equivalent safeguards offered by our sub-processors.",
      },
      { type: "h2", text: "10. Your rights (GDPR)" },
      {
        type: "p",
        text: "Subject to applicable law you have the following rights. To exercise any of them, email Compliance@arqonnect.io. We respond within 30 days.",
      },
      {
        type: "ul",
        items: [
          "Access: request a copy of the personal data we hold about you.",
          "Rectification: ask us to correct inaccurate data.",
          "Erasure (right to be forgotten): request deletion of your personal data. See also Data Deletion.",
          "Portability: receive your data in a machine-readable format.",
          "Restriction / objection: object to processing based on legitimate interest.",
          "Withdraw consent: at any time, with effect for the future. Use the unsubscribe link in any marketing email.",
          "Lodge a complaint with the data protection authority in your jurisdiction.",
        ],
      },
      { type: "h2", text: "11. California residents (CCPA / CPRA)" },
      {
        type: "p",
        text: 'If you are a California resident, the California Consumer Privacy Act gives you the right to know what personal information we collect about you, the right to delete it, the right to correct inaccurate information, and the right to opt out of the "sale" or "sharing" of personal information. ArQonnect does not sell personal information and does not share personal information for cross-context behavioural advertising. To exercise these rights, contact Compliance@arqonnect.io.',
      },
      { type: "h2", text: "12. WhatsApp opt-in & messaging consent" },
      {
        type: "p",
        text: "ArQonnect requires its business customers to obtain explicit opt-in consent from end-users before sending business-initiated WhatsApp template messages on their behalf. Acceptable opt-in mechanisms include website forms, WhatsApp keyword reply, and in-person consent. End-users can opt out at any time by replying STOP to any WhatsApp message; opt-out records are kept for at least 5 years. After a valid opt-out, further business-initiated sends are blocked immediately at the send gate, and suppression is propagated to queued campaigns and audience syncs within one business day. ArQonnect does not send unsolicited messages.",
      },
      { type: "h2", text: "13. Children" },
      {
        type: "p",
        text: "ArQonnect is a B2B service and is not directed to children under 16. We do not knowingly collect personal data from children. If you believe a child has provided us with personal data, contact us so we can delete it.",
      },
      { type: "h2", text: "14. Changes to this policy" },
      {
        type: "p",
        text: "We may update this policy from time to time. Material changes will be announced on this page and notified to account owners by email at least 30 days in advance.",
      },
      { type: "h2", text: "15. Contact" },
      {
        type: "p",
        text: "Privacy questions, data subject requests, and DPA requests: Compliance@arqonnect.io. General inquiries: info@arqonnect.io. Product support: support@arqonnect.io. Postal mail: M/S ArQonnect, HOUSE NO 691-A1 Haider Road Township, Lahore, Punjab 54000, Pakistan. Phone: +923204525049.",
      },
    ],
  },
  {
    slug: "terms",
    title: "Terms of Service",
    description:
      "Binding terms between ArQonnect and customers who create an account or use the platform.",
    updated: "2026-10-19",
    blocks: [
      {
        type: "p",
        text: 'These Terms of Service ("Terms") form a binding contract between ArQonnect, of Lahore, Pakistan ("ArQonnect", "we", "us") and the individual or entity that creates an account or uses our services ("Customer", "you"). By accessing the ArQonnect dashboard, APIs or webhooks, you agree to these Terms. If you do not agree, do not use the service.',
      },
      { type: "h2", text: "1. The service" },
      {
        type: "p",
        text: "ArQonnect is a software-as-a-service (SaaS) platform delivered digitally and accessed through a web browser at https://app.arqonnect.io (marketing site: https://www.arqonnect.io and https://arqonnect.io). It enables businesses to run AI-powered conversations across WhatsApp, Instagram, Messenger and website chat, ground replies in their own knowledge base, launch broadcasts, and hand off to their support team whenever a human touch is needed. Current public plan prices and allowances are published at https://www.arqonnect.io/pricing.",
      },
      { type: "h2", text: "2. Account & eligibility" },
      {
        type: "ul",
        items: [
          "You must be at least 18 years old to create an account.",
          "You must use a valid business email address. Free webmail addresses (Gmail, Yahoo, Hotmail) may be rejected at our discretion.",
          "You are responsible for everything that happens under your account and must keep your credentials confidential. Notify us immediately at Compliance@arqonnect.io if you suspect unauthorized access.",
          "Accounts are typically provisioned by our staff via email invitation; self-service signup is available where enabled.",
        ],
      },
      { type: "h2", text: "3. Subscription & billing" },
      {
        type: "ul",
        items: [
          "Subscription fees and eligible one-time setup fees are billed via Paddle (Paddle.com Market Ltd and affiliated entities), our PCI-DSS-compliant Merchant of Record (MoR). Paddle collects payment, calculates and remits applicable tax, issues receipts and invoices, and handles card chargebacks. ArQonnect provides the digital software subscription and related services you purchase. Buyer checkout is also subject to Paddle's Buyer Terms where presented at payment.",
          "Card charges may appear on your statement under \"Paddle\", \"Paddle.com\", or a similar MoR descriptor rather than \"ArQonnect\". For billing or refund questions, contact Compliance@arqonnect.io and include your invoice number; you may also use Paddle buyer support where directed on your receipt.",
          "Prices are listed on https://www.arqonnect.io/pricing exclusive of applicable taxes. Tax is computed at checkout based on your billing location. Third-party usage (Meta messaging fees, AI model providers, calendar providers, optional CRM seats) is billed by those providers and is not included in ArQonnect plan fees unless an order form says otherwise.",
          "Plans (Starter, Growth, Scale) include a monthly AI conversation allowance published on the pricing page (Starter 500, Growth 2,000, Scale 6,000 conversations/month unless an order form states otherwise). A conversation is a continuous thread with an end-user on a connected channel. Allowances reset at the start of each calendar month (UTC).",
          "What happens at the allowance. When an organization reaches its allowance, automated AI replies pause until the next month begins or the plan is upgraded. Your inbox, conversation history and data stay fully accessible, and your team can keep replying manually. We never bill silent overages.",
          "One-time setup fees cover channel connection, knowledge loading, Business Twin configuration and team training for the scoped plan. Setup fees are listed per plan on the pricing page and may be invoiced with or before the first subscription period.",
          "You may cancel your subscription at any time from the dashboard (or by emailing support@arqonnect.io). Cancellation takes effect at the end of the current billing period; we do not pro-rate partial months unless required by law.",
          "We may change prices on at least 30 days' notice. Continuing to use the service after a price change means you accept the new price for the next renewal.",
        ],
      },
      { type: "h2", text: "4. Refund policy (30-day money-back guarantee)" },
      {
        type: "p",
        text: "New subscribers may request a full refund of their first paid subscription invoice within 30 days if the service does not meet their expectations. Setup-fee refunds, if any, follow the Refund Policy. Refunds are processed within 5–10 business days back to the original payment method via Paddle. Full eligibility, exclusions and the request process are in the Refund Policy at https://www.arqonnect.io/legal/refund.",
      },
      { type: "h2", text: "5. Acceptable use" },
      {
        type: "p",
        text: "Your use of ArQonnect is also governed by our Acceptable Use Policy (AUP), which is incorporated into these Terms by reference. In summary, you agree not to:",
      },
      {
        type: "ul",
        items: [
          "Send spam, unsolicited bulk messages, or any messages outside Meta's WhatsApp Business, Instagram Messaging, or Messenger Platform policies.",
          "Use ArQonnect for prohibited categories listed in the AUP (gambling, adult content, weapons, illegal substances, MLM, etc.).",
          "Attempt to deceive, mislead or impersonate humans when an end-user directly asks whether they are speaking to a person or AI.",
          "Reverse-engineer, probe, scrape, or interfere with the security of the service.",
          "Upload content you do not have the right to use, or content that is unlawful, infringing, or harmful.",
        ],
      },
      {
        type: "p",
        text: "We may suspend or terminate accounts that violate the AUP, with or without prior notice depending on severity.",
      },
      { type: "h2", text: "6. AI disclosure" },
      {
        type: "p",
        text: "ArQonnect powers messaging with AI-driven automation. End-users may be communicating with an artificial-intelligence system rather than a human representative. Where applicable law requires (and as a product default), the first AI reply includes a clear automated-assistant notice. You agree not to disable required transparency notices. Your human support team stays in the loop and takes over when the AI cannot resolve a query or an end-user requests escalation. See /legal/ai-transparency. ArQonnect does not claim Meta partnership or endorsement.",
      },
      { type: "h2", text: "7. Your content & data" },
      {
        type: "p",
        text: 'You retain ownership of all content you upload to ArQonnect (knowledge-base documents, FAQs, persona prompts, message templates) and of all messages exchanged through your channel connections ("Customer Data"). You grant us a worldwide, non-exclusive, royalty-free license to host, transmit, process and display Customer Data solely as necessary to provide the service.',
      },
      {
        type: "p",
        text: "How we handle Customer Data as a data processor under GDPR is described in our Privacy Policy and our Data Processing Agreement.",
      },
      { type: "h2", text: "8. Service availability" },
      {
        type: "p",
        text: "We operate the service with commercially reasonable care and aim for high availability of the dashboard and webhook ingestion. Any contractual uptime percentage, service credits, or RTO/RPO figures apply only if stated in a signed enterprise MSA or SLA. Scheduled maintenance is announced in advance whenever possible. We do not guarantee Meta, WhatsApp, Instagram, Messenger, or third-party LLM availability.",
      },
      { type: "h2", text: "9. Suspension & termination" },
      {
        type: "ul",
        items: [
          "Either party may terminate at any time. You can self-cancel from the dashboard. We may terminate on 30 days' notice for convenience or immediately for cause (AUP violation, non-payment longer than 14 days, security risk, fraud).",
          "Upon termination: your access ends, we delete your data within 30 days unless retention is required by law, and any unpaid fees become immediately due.",
        ],
      },
      { type: "h2", text: "10. Disclaimers" },
      {
        type: "p",
        text: 'The service is provided "as is" and "as available". To the maximum extent permitted by law, we disclaim all implied warranties of merchantability, fitness for a particular purpose, and non-infringement. AI-generated responses may be inaccurate; you remain responsible for reviewing replies before they are sent in regulated industries (medical, legal, financial, etc.).',
      },
      { type: "h2", text: "11. Limitation of liability" },
      {
        type: "p",
        text: "To the maximum extent permitted by law, neither party will be liable for indirect, incidental, special, consequential or punitive damages, or loss of profits, revenue, data or goodwill. Our aggregate liability arising out of or related to these Terms will not exceed the fees you paid us in the twelve (12) months preceding the claim.",
      },
      { type: "h2", text: "12. Indemnification" },
      {
        type: "p",
        text: "You will defend and indemnify ArQonnect against any third-party claim arising from your Customer Data, your violation of the AUP, or your violation of applicable law (including data protection and anti-spam laws).",
      },
      { type: "h2", text: "13. Governing law & disputes" },
      {
        type: "p",
        text: "These Terms are governed by the laws of the Islamic Republic of Pakistan, without regard to its conflict-of-laws principles. Any dispute will be resolved in the courts of Lahore, Pakistan, except that either party may seek injunctive relief in any court of competent jurisdiction. Where you are an EU/UK consumer, mandatory local consumer-protection rights also apply.",
      },
      { type: "h2", text: "14. Changes to these Terms" },
      {
        type: "p",
        text: "We may update these Terms from time to time. Material changes will be announced on this page and notified to account owners by email at least 30 days in advance.",
      },
      { type: "h2", text: "15. Contact" },
      {
        type: "p",
        text: "Questions about these Terms: Compliance@arqonnect.io. Postal mail to ArQonnect, Lahore, Pakistan.",
      },
    ],
  },
  {
    slug: "cookies",
    title: "Cookie Policy",
    description:
      "How ArQonnect uses cookies on the website and dashboard, and how you can manage them.",
    updated: "2026-09-28",
    blocks: [
      {
        type: "p",
        text: 'A "cookie" is a small text file stored on your device by your browser. ArQonnect uses a small number of cookies. We do not use third-party advertising cookies and we do not sell or share your data for cross-context advertising.',
      },
      { type: "h2", text: "1. Categories" },
      { type: "h3", text: "Strictly necessary (always on)" },
      {
        type: "table",
        headers: ["Name", "Set by", "Purpose", "Lifetime"],
        rows: [
          ["Session cookies", "Auth provider", "Keeps you signed in to your dashboard.", "Session"],
          ["CSRF / auth cookies", "Auth provider", "Protects the sign-in flow.", "Up to 1 year"],
          ["theme / arq-theme", "ArQonnect", "Remembers your light/dark theme choice.", "1 year"],
        ],
      },
      { type: "h3", text: "Analytics (optional / production only)" },
      {
        type: "p",
        text: "When website analytics are enabled in production, Google Analytics 4 and Ahrefs Web Analytics (analytics.ahrefs.com) load only after you Accept analytics on the cookie notice (or an equivalent preference). Both measure aggregated traffic / SEO-related usage on https://www.arqonnect.io. Reject optional, browser blockers, Global Privacy Control, or Do Not Track are treated as a preference against these optional analytics.",
      },
      {
        type: "table",
        headers: ["Name", "Set by", "Purpose", "Lifetime"],
        rows: [
          [
            "Analytics cookies",
            "Analytics provider",
            "Distinguish visitors and measure site usage (when analytics are enabled).",
            "Up to 2 years",
          ],
        ],
      },
      {
        type: "p",
        text: "On https://arqonnect.io we show a cookie notice when optional analytics are enabled. Analytics cookies load only if you choose Accept analytics; Reject optional stores your preference in localStorage and keeps analytics off. Global Privacy Control and Do Not Track signals are honoured as a rejection of optional analytics.",
      },
      { type: "h2", text: "2. How to manage cookies" },
      {
        type: "p",
        text: "You can clear or block cookies in your browser settings. Blocking session cookies may prevent you from staying signed in to the dashboard.",
      },
      {
        type: "p",
        text: "Most browsers honour the global Do Not Track and Global Privacy Control signals; we treat both as a rejection of optional analytics cookies where technically feasible.",
      },
      { type: "h2", text: "3. Contact" },
      {
        type: "p",
        text: "Cookie or privacy questions: Compliance@arqonnect.io.",
      },
    ],
  },
  {
    slug: "refund",
    title: "Refund Policy",
    description:
      "30-day money-back guarantee for new ArQonnect subscriptions, setup fees, and how refunds are processed via Paddle.",
    updated: "2026-10-19",
    blocks: [
      {
        type: "p",
        text: "This Refund Policy applies to digital SaaS purchases of ArQonnect (Starter, Growth, Scale and related setup fees) sold through our website and billed by Paddle as Merchant of Record. It is designed to be clear for customers and for payment-network / MoR review.",
      },
      {
        type: "p",
        text: "We want you to be confident that ArQonnect is the right platform for your business. If it is not, you can request a full refund of your first paid subscription invoice within 30 days, subject to the rules below.",
      },
      { type: "h2", text: "1. Subscription eligibility (30-day money-back)" },
      {
        type: "ul",
        items: [
          "You must request the refund within 30 days of the date of your first paid subscription invoice on a new account.",
          "The guarantee covers that first subscription invoice only. Later renewals and earlier periods are not refundable under this guarantee.",
          "The guarantee applies to monthly and annual self-serve plans (Starter, Growth, Scale) listed at https://www.arqonnect.io/pricing. Custom Enterprise or white-label contracts follow the refund terms in the signed order form.",
          "Add-on and third-party usage charges (Meta template messages, AI model usage billed by providers, optional CRM seats, extra storage) are not refundable by ArQonnect because they reflect costs already incurred with third parties.",
        ],
      },
      { type: "h2", text: "2. One-time setup fees" },
      {
        type: "ul",
        items: [
          "Setup fees pay for done-for-you onboarding work (channel connection, knowledge loading, Twin configuration, training) for your scoped plan.",
          "If we have not started scoped setup work, you may request a full setup-fee refund within 14 days of payment.",
          "If scoped setup work has started, setup fees are non-refundable except where required by law or where we fail to deliver the agreed scoped go-live for reasons solely on our side after you provided required materials and access on time. In that case you may request a setup-fee refund within 14 days of the missed go-live date.",
          "Delays caused by missing customer content, delayed approvals, third-party account holds (including Meta), or customer-requested scope changes do not qualify for a setup-fee refund.",
        ],
      },
      { type: "h2", text: "3. Exclusions" },
      {
        type: "p",
        text: "We may decline a refund where the account has clearly been used in bad faith, including:",
      },
      {
        type: "ul",
        items: [
          "violation of our Acceptable Use Policy, Meta's WhatsApp Business Messaging Policy, or applicable law;",
          "sending bulk outbound messages (more than 1,000 template messages) in the 30-day window before requesting a refund;",
          "fraudulent payment, chargebacks already filed with the card issuer, or repeated refund requests across multiple accounts.",
        ],
      },
      { type: "h2", text: "4. How to request a refund" },
      {
        type: "ul",
        items: [
          'Email Compliance@arqonnect.io from the email address registered on your account, with the subject line "Refund request".',
          "Include your organization name, the Paddle / invoice number, and (optional) a short note on what did not work for you.",
          "We confirm receipt within 1 business day and process approved refunds within 5–10 business days back to the original payment method via Paddle. Bank settlement times depend on your card issuer.",
        ],
      },
      { type: "h2", text: "5. Cancellation vs. refund" },
      {
        type: "p",
        text: "Cancelling your subscription stops future renewals; it does not automatically refund the most recent invoice. If you want both, cancel from the dashboard (or email support@arqonnect.io) and submit a refund request as above while still within the eligible window.",
      },
      { type: "h2", text: "6. Payment processor (Paddle)" },
      {
        type: "p",
        text: "Subscription and eligible setup payments are handled by Paddle as our PCI-DSS-compliant Merchant of Record. Paddle collects applicable taxes, issues invoices and receipts, and handles chargebacks. Refunds are issued via the same processor. Your receipt and invoice name the MoR entity. Paddle's own buyer terms and refund practices may also apply where presented at checkout; where they conflict with mandatory consumer law, the higher consumer protection prevails.",
      },
      { type: "h2", text: "7. Statutory consumer rights" },
      {
        type: "p",
        text: "Where you purchase as a consumer in the EU, UK or another jurisdiction with mandatory withdrawal rights (for example the 14-day EU right of withdrawal for distance contracts), this policy is in addition to, and does not reduce, those rights. Our 30-day subscription guarantee is intended to be at least as generous as the common EU minimum for eligible digital services, subject to lawful exceptions for digital content supplied with consent.",
      },
      { type: "h2", text: "8. Contact" },
      {
        type: "p",
        text: "Refund and billing: Compliance@arqonnect.io. Product support: support@arqonnect.io. Pricing: https://www.arqonnect.io/pricing.",
      },
    ],
  },
  {
    slug: "acceptable-use",
    title: "Acceptable Use Policy",
    description:
      "Rules every ArQonnect customer must follow when using the platform and messaging channels.",
    updated: "2026-09-23",
    blocks: [
      {
        type: "p",
        text: 'This Acceptable Use Policy ("AUP") is part of our Terms of Service. It explains what you may and may not do with the ArQonnect platform. We enforce it strictly because Meta, WhatsApp and our other channel providers hold us accountable for what is sent through their networks.',
      },
      { type: "h2", text: "1. Prohibited industries & categories" },
      {
        type: "p",
        text: "You may not use ArQonnect to send messages on behalf of, or to promote:",
      },
      {
        type: "table",
        headers: ["Category", "Why"],
        rows: [
          ["Gambling, online casinos, sports-betting tipsters", "Meta WhatsApp Commerce policy violation"],
          [
            "Cryptocurrency trading, ICO/airdrop promotion, signal groups",
            "Meta WhatsApp Commerce policy violation",
          ],
          [
            "Illegal substances, recreational drugs, drug paraphernalia",
            "Legal + Meta policy violation",
          ],
          ["Adult, sexual or escort services", "Meta policy violation"],
          ["Weapons, ammunition, firearms accessories", "Meta WhatsApp Commerce policy violation"],
          [
            "Multi-level marketing, pyramid schemes, get-rich-quick offers",
            "Meta WhatsApp Commerce policy violation",
          ],
          [
            "Political campaigning, electioneering, paid political ads",
            "Meta restricted category in most regions",
          ],
          [
            "Debt collection using harassing or deceptive tactics",
            "Legal violation in most jurisdictions",
          ],
          [
            "Bulk SMS / bulk-WhatsApp resellers, spam-as-a-service",
            "WhatsApp Business API Terms violation",
          ],
          ["Phishing, fraud, impersonation of other brands", "Legal + WhatsApp policy violation"],
          ["Malware, exploits, hacking-tool distribution", "Legal + Meta / hosting TOS violation"],
          ["Tobacco, vape, e-cigarette sales (B2C)", "Meta WhatsApp Commerce policy violation"],
          ["Counterfeit goods, IP-infringing merchandise", "Legal violation"],
        ],
      },
      {
        type: "p",
        text: "Some industries (alcohol B2C, financial services, healthcare, regulated dating) require explicit pre-approval from us. Email Compliance@arqonnect.io before launching.",
      },
      { type: "h2", text: "2. WhatsApp messaging rules" },
      {
        type: "ul",
        items: [
          "Opt-in is mandatory. You may only send business-initiated WhatsApp template messages to contacts who have explicitly opted in. Accepted methods include: (a) a website form with a clear WhatsApp consent checkbox, (b) in-person consent recorded on paper or in your CRM, (c) keyword opt-in by WhatsApp reply (e.g., the customer replies YES to subscribe), or (d) any other mechanism permitted by Meta's WhatsApp Business Policy. You must retain proof of consent for each contact for at least 5 years and surface that proof on request from us, Meta, or the contact themselves. ArQonnect reserves the right to suspend, without notice, any account found contacting non-opted-in recipients.",
          "Use approved WhatsApp templates outside the WhatsApp 24-hour customer-care window. Free-form WhatsApp messages are only allowed inside that WhatsApp window. Instagram and Messenger follow their own messaging windows and entry rules. ArQonnect enforces channel-specific controls and switches to template mode when a WhatsApp window is closed.",
          "Honour opt-outs immediately. If a recipient replies STOP / UNSUBSCRIBE (or equivalent), further business-initiated sends must stop at once. Remove them from broadcast audiences and syncs within one business day.",
          "Respect Meta throughput and ArQonnect caps. Meta applies its own WABA messaging tiers. ArQonnect may also enforce an internal plan or safety cap (for example 250 outbound template messages per day per number on unverified / low-tier numbers). Do not treat any ArQonnect cap as Meta's universal limit.",
          "No identical content from many numbers. Sending the same message body from rotating numbers to evade rate limits is grounds for immediate termination and a Meta policy report.",
          "Templates must match approved content. Modifying variables is allowed; modifying the template body invalidates the approval.",
          "Broadcasts and campaigns may only target opted-in audiences with approved templates. Purchased or scraped lists and unsolicited bulk messaging are prohibited.",
        ],
      },
      { type: "h2", text: "3. AI behaviour" },
      {
        type: "ul",
        items: [
          "You may not configure the AI to claim to be human. Where required, the first AI reply must disclose that the assistant is automated, and it must still identify as AI if asked.",
          "You may not use ArQonnect for deceptive impersonation, voice cloning of a real person without lawful consent, deepfakes, or synthetic media intended to mislead.",
          "You may not use ArQonnect to generate content that is harmful, deceptive, defamatory, harassing, or that targets a person based on a protected characteristic.",
          "You may not use the platform to generate or distribute non-consensual intimate imagery, content sexualising minors, or medical / legal advice without appropriate licensure.",
          "You are responsible for the accuracy of your knowledge-base uploads. Misleading product claims, regulated health/financial advice, or unsubstantiated claims are your liability, not ours.",
        ],
      },
      { type: "h2", text: "4. Security" },
      {
        type: "ul",
        items: [
          "Do not probe, scan, or attempt to bypass ArQonnect's security controls. Responsible-disclosure submissions are welcome at Compliance@arqonnect.io.",
          "Do not use the API to scrape large volumes of contact data, or to enumerate accounts.",
          "Do not share your account credentials. Each human user gets their own login under your organization.",
        ],
      },
      { type: "h2", text: "5. Enforcement" },
      {
        type: "p",
        text: "We may suspend or terminate accounts that violate this AUP, with notice when reasonable and immediately for severe violations (spam, fraud, safety risks). We will report unlawful activity to the relevant authorities and channel providers when required.",
      },
      { type: "h2", text: "6. Reporting abuse" },
      {
        type: "p",
        text: "To report abuse of the ArQonnect platform, email Compliance@arqonnect.io. We acknowledge reports within 2 business days.",
      },
    ],
  },
  {
    slug: "dpa",
    title: "Data Processing Agreement",
    description:
      "Standard DPA governing ArQonnect's processing of personal data on behalf of customers.",
    updated: "2026-09-23",
    blocks: [
      {
        type: "p",
        text: 'This Data Processing Agreement ("DPA") forms part of the Terms of Service between ArQonnect ("Processor", "ArQonnect") and the customer that has accepted those Terms ("Controller"). It applies whenever ArQonnect processes Personal Data on the Controller\'s behalf in the course of providing the ArQonnect service.',
      },
      {
        type: "p",
        text: "A signed PDF copy of this DPA is available on request. Email Compliance@arqonnect.io with your organization name and the legal entity that should appear on the signed copy.",
      },
      { type: "h2", text: "1. Definitions" },
      {
        type: "p",
        text: '"Controller", "Processor", "Personal Data", "Processing", "Sub-processor", "Data Subject", and "Supervisory Authority" have the meanings given in the EU General Data Protection Regulation 2016/679 ("GDPR") and the UK GDPR.',
      },
      { type: "h2", text: "2. Subject matter, nature & purpose of processing" },
      {
        type: "ul",
        items: [
          "Subject matter: processing of Personal Data necessary to deliver the ArQonnect service to the Controller.",
          "Nature: message routing, AI inference, retrieval-augmented generation, analytics, conversation storage, template management, broadcasts.",
          "Purpose: to enable the Controller to operate customer conversations across WhatsApp, Instagram and Messenger.",
          "Duration: for the term of the Controller's subscription, plus deletion grace period (30 days).",
          "Categories of Data Subjects: the Controller's employees and representatives (account users), and end-users who initiate or receive messages via the channels the Controller has connected.",
          "Categories of Personal Data: name, email, phone number, social-handle, message content, message metadata, uploaded knowledge-base content, billing identifiers.",
        ],
      },
      { type: "h2", text: "3. Obligations of the Processor (ArQonnect)" },
      {
        type: "ul",
        items: [
          "Process Personal Data only on documented instructions from the Controller, including those reflected in the Terms and the Controller's configuration choices in the dashboard.",
          "Ensure that personnel authorised to process Personal Data are bound by confidentiality.",
          "Implement appropriate technical and organisational measures (see Annex II below).",
          "Not engage a Sub-processor without the Controller's general authorisation, and notify the Controller in writing of any intended changes (Section 6).",
          "Assist the Controller in fulfilling Data Subject requests (access, rectification, erasure, portability, restriction, objection) within 30 days of request.",
          "Notify the Controller without undue delay (and in any event within 72 hours) after becoming aware of a Personal Data breach.",
          "On termination, delete or return Personal Data within 30 days unless retention is required by law.",
        ],
      },
      { type: "h2", text: "4. Obligations of the Controller" },
      {
        type: "ul",
        items: [
          "Ensure a lawful basis exists for the processing, including (where required) collecting valid opt-in consent from end-users for WhatsApp / Instagram / Messenger communications.",
          "Maintain the accuracy of the Personal Data uploaded to the service.",
          "Configure access controls in the dashboard appropriately and rotate credentials when team members leave.",
        ],
      },
      { type: "h2", text: "5. Security (Annex II)" },
      {
        type: "ul",
        items: [
          "TLS 1.2+ in transit. AES-256-GCM at rest for all secrets.",
          "Role-based access control with separation of duties between platform staff and Controller users.",
          "Multi-factor authentication enforced for ArQonnect staff. Customers can require it for their organization users.",
          "Per-tenant data isolation. Every database query and vector-store namespace is scoped to a single organization.",
          "Daily encrypted backups, 30-day retention.",
          "Vulnerability management; responsible disclosure handled at Compliance@arqonnect.io.",
        ],
      },
      { type: "h2", text: "6. Sub-processors (Annex III)" },
      {
        type: "p",
        text: "The Controller authorizes ArQonnect to engage Sub-processors in the following categories: authentication, cloud hosting and storage, WhatsApp Business API infrastructure partners where used, AI model inference, email delivery, error monitoring, and optional website analytics. Meta Platforms is an independent platform provider for WhatsApp, Instagram and Messenger (not automatically an ArQonnect sub-processor). Paddle acts as Merchant of Record for subscription billing (or successor MoR named on the invoice). A current named list is available to the Controller on request at Compliance@arqonnect.io. We will notify subscribers in writing at least 30 days before adding or replacing a Sub-processor that materially changes how their data is handled.",
      },
      { type: "h2", text: "7. International transfers" },
      {
        type: "p",
        text: "Where Personal Data is transferred from the EEA, UK or Switzerland to a country without an adequacy decision, the parties incorporate the European Commission's Standard Contractual Clauses (SCCs, Module 2: Controller-to-Processor) by reference. The UK Addendum applies to UK transfers; the Swiss DPA applies to Swiss transfers.",
      },
      { type: "h2", text: "8. Audits" },
      {
        type: "p",
        text: "The Controller may, no more than once per twelve-month period (and in addition any time after a confirmed breach), audit our compliance with this DPA by submitting a written questionnaire that we will answer within 30 days. On-site audits are available for Enterprise customers under NDA.",
      },
      { type: "h2", text: "9. Liability" },
      {
        type: "p",
        text: "Each party's liability arising out of or related to this DPA is subject to the limitations and exclusions of liability set out in the Terms.",
      },
      { type: "h2", text: "10. Order of precedence" },
      {
        type: "p",
        text: "In the event of a conflict between this DPA and the Terms, this DPA prevails to the extent it relates to the processing of Personal Data.",
      },
      { type: "h2", text: "11. Governing law" },
      {
        type: "p",
        text: "This DPA is governed by the laws of the Islamic Republic of Pakistan. Where mandatory data-protection law (e.g. GDPR / UK GDPR) applies, that law prevails over this clause to the extent of any conflict.",
      },
      { type: "h2", text: "12. Signatures" },
      {
        type: "p",
        text: "Acceptance of the Terms via account creation, or use of the service, constitutes acceptance of this DPA. A signed counterpart is available on request from Compliance@arqonnect.io.",
      },
    ],
  },
  {
    slug: "data-deletion",
    title: "Data Deletion",
    description:
      "How to request erasure of personal data held by ArQonnect, including Meta's data-deletion callback.",
    updated: "2026-09-23",
    blocks: [
      {
        type: "p",
        text: 'Right to erasure under GDPR Art. 17 and Meta Platform Terms.',
      },
      {
        type: "p",
        text: 'You have the right to request deletion of your personal data held by ArQonnect. This page describes (a) how individuals (including end-users who interacted with a business using ArQonnect) can request deletion, and (b) the programmatic callback URL that Meta uses for its "Data Deletion Request" flow.',
      },
      { type: "h2", text: "1. Who can request deletion" },
      {
        type: "ul",
        items: [
          "Business customers (account holders). Owners can delete their organization from the dashboard at Settings → Danger zone → Delete organization, or by emailing us as below.",
          "End-users. If you sent a message to a business that uses ArQonnect and want your conversation history deleted, you can either reply STOP on the WhatsApp channel to be removed from broadcast lists, or email us with your phone number / channel handle so we can locate the records.",
          "Meta App Review crawler. Meta's Data Deletion Request flow uses the callback URL below.",
        ],
      },
      { type: "h2", text: "2. How to request deletion (humans)" },
      {
        type: "ul",
        items: [
          'Email Compliance@arqonnect.io with the subject line "Data deletion request".',
          "Include enough information for us to locate your records: the email registered on your account or, for end-users, the WhatsApp / Instagram / Messenger handle and the business you contacted.",
          "We verify the request within 5 business days (we may ask follow-up questions to confirm identity).",
          "We complete deletion within 30 days of verification and confirm by email. Encrypted backups are overwritten in the next backup rotation cycle (≤ 30 days).",
        ],
      },
      { type: "h2", text: "3. What gets deleted" },
      {
        type: "ul",
        items: [
          "Account profile, organization membership, billing identifiers.",
          "Conversation history (messages, media, AI replies) associated with your phone number / channel handle.",
          "RAG knowledge documents and chunked embeddings.",
          "Encrypted channel-provider credentials.",
        ],
      },
      { type: "h2", text: "4. What we may retain (and why)" },
      {
        type: "ul",
        items: [
          'Anonymized aggregate usage metrics (e.g. "# of conversations / day") that cannot be linked back to you.',
          "Records required by tax / accounting law (invoice metadata) for the period mandated by Pakistani law (typically 5 years).",
          "Audit log entries necessary for security investigations, retained for up to 12 months.",
        ],
      },
      { type: "h2", text: "5. Meta Data-Deletion callback URL" },
      {
        type: "p",
        text: "Meta App Review requires every app that uses Meta Platform Data to publish a callback endpoint. Ours is:",
      },
      {
        type: "p",
        text: "https://api.arqonnect.io/api/v1/data-deletion-callback",
      },
      {
        type: "p",
        text: "It accepts a signed Meta deletion request, parses the user identifier, enqueues a deletion job, and responds with the JSON payload Meta expects (url + confirmation_code) so the end-user can track the request. The same handler is also reachable at https://api.arqonnect.io/api/v1/data-deletion-callback for backward compatibility with Meta apps configured before May 2026.",
      },
      { type: "h2", text: "6. Right to lodge a complaint" },
      {
        type: "p",
        text: "If you believe we have not handled your request correctly, you may complain to your local data-protection authority. EU residents may contact their national supervisory authority; UK residents may contact the ICO.",
      },
      { type: "h2", text: "7. Contact" },
      {
        type: "p",
        text: "Privacy / deletion: Compliance@arqonnect.io.",
      },
    ],
  },
  {
    slug: "security",
    title: "Security",
    description:
      "How ArQonnect protects customer data — technical and organizational practices (overview).",
    updated: "2026-09-28",
    blocks: [
      {
        type: "p",
        text: "This page summarizes the security practices we apply to the ArQonnect platform and customer data. It is an overview for due diligence (including payment and cloud reviews) and does not replace contractual commitments in our Terms, Privacy Policy, or Data Processing Agreement. ArQonnect does not claim third-party certifications (such as SOC 2 or ISO 27001) unless we publish a specific attestation document.",
      },
      { type: "h2", text: "1. Scope" },
      {
        type: "p",
        text: "These practices apply to https://arqonnect.io, https://app.arqonnect.io, https://api.arqonnect.io, and the infrastructure that stores and processes Customer Data on behalf of our subscribers.",
      },
      { type: "h2", text: "2. Infrastructure & hosting" },
      {
        type: "ul",
        items: [
          "Production workloads run on managed cloud infrastructure (primarily Amazon Web Services) with database hosting in Asia-Pacific by default unless otherwise agreed in an Enterprise order form.",
          "Media and attachments are stored in private object storage; access uses time-limited signed URLs.",
          "Encrypted database backups are retained for up to 30 days, then overwritten.",
        ],
      },
      { type: "h2", text: "3. Encryption & data protection" },
      {
        type: "ul",
        items: [
          "TLS 1.2 or higher for data in transit between clients, our APIs, and sub-processors.",
          "AES-256-GCM at rest for integration credentials, channel-provider tokens, and model API keys.",
          "Per-tenant data isolation enforced in application logic and database queries so one organization's data is not exposed to another.",
        ],
      },
      { type: "h2", text: "4. Access control" },
      {
        type: "ul",
        items: [
          "Role-based access for customer users within each organization.",
          "Separation between ArQonnect platform staff access and customer dashboard access; staff access is limited to what is needed for support and operations.",
          "Multi-factor authentication enforced for ArQonnect staff; customers can require MFA for their organization where supported in the dashboard.",
        ],
      },
      { type: "h2", text: "5. Monitoring, logging & incidents" },
      {
        type: "ul",
        items: [
          "Platform logs for security and reliability are retained for up to 90 days, then deleted (see Privacy Policy).",
          "We investigate suspected unauthorized access and notify affected customers without undue delay when a personal-data breach is confirmed, in line with our DPA.",
          "Error monitoring may be enabled via a sub-processor (for example Sentry) to diagnose production faults; see Privacy Policy §8.",
        ],
      },
      { type: "h2", text: "6. Vulnerability management" },
      {
        type: "ul",
        items: [
          "Regular vulnerability scanning of internet-facing services.",
          "Responsible disclosure: report suspected vulnerabilities to Compliance@arqonnect.io. Do not perform disruptive testing without written authorization.",
        ],
      },
      { type: "h2", text: "7. Payments" },
      {
        type: "p",
        text: "We do not store full card numbers on ArQonnect servers. Subscription and setup payments are processed by Paddle as our PCI-DSS-compliant Merchant of Record; only limited billing metadata (such as last four digits, country, and subscription status) is retained in our systems. See Terms §3, the Refund Policy, and https://www.arqonnect.io/pricing.",
      },
      { type: "h2", text: "8. Your responsibilities" },
      {
        type: "ul",
        items: [
          "Protect dashboard credentials and rotate access when team members leave.",
          "Only upload knowledge-base and messaging content you have the right to use.",
          "Configure channel integrations using Meta-approved apps and comply with platform policies.",
        ],
      },
      { type: "h2", text: "9. Contact" },
      {
        type: "p",
        text: "Security questions and responsible disclosure: Compliance@arqonnect.io.",
      },
    ],
  },
  {
    slug: "ai-transparency",
    title: "AI Transparency",
    description:
      "How ArQonnect AI assistants work, first-interaction disclosure, human handoff, limitations, and data handling.",
    updated: "2026-11-04",
    blocks: [
      {
        type: "p",
        text: "ArQonnect AI replies are grounded in FAQs, documents, and policies uploaded by the business customer. The system retrieves relevant passages and asks an LLM to draft a reply. It does not claim unrestricted general knowledge or capabilities that are not shipped.",
      },
      { type: "h2", text: "1. First-interaction disclosure" },
      {
        type: "p",
        text: "Where EU AI Act transparency rules apply (and as a product default), the first AI reply in a conversation includes a clear notice that the assistant is automated, unless the AI nature is already obvious from the channel context. A statement on this page alone is not a substitute for in-product notice.",
      },
      { type: "h2", text: "2. Human escalation" },
      {
        type: "p",
        text: "End-users can request a person. Low-confidence, complaint, sensitive, or unknown queries are handed to the business customer's human inbox when configured. Agent availability is controlled by the customer.",
      },
      { type: "h2", text: "3. Limitations" },
      {
        type: "ul",
        items: [
          "Answers may be incorrect or outdated if knowledge is stale.",
          "Pricing, medical, legal, and financial claims must stay within approved knowledge and lawful customer workflows.",
          "ArQonnect does not offer voice cloning of real people, deepfakes, or deceptive impersonation tools.",
        ],
      },
      { type: "h2", text: "4. Data handling" },
      {
        type: "p",
        text: "Prompts may include the end-user message, retrieved knowledge chunks, and limited conversation context. LLM vendors and retention are described in the Privacy Policy. Meta Business Solution Data is not used to train or improve shared / general models where prohibited. Tenant data is isolated.",
      },
      { type: "h2", text: "5. Contact" },
      {
        type: "p",
        text: "Questions: Compliance@arqonnect.io",
      },
    ],
  },
  {
    slug: "meta-integration",
    title: "Meta Integration Disclosure",
    description:
      "How ArQonnect connects to WhatsApp, Instagram and Messenger, asset ownership, and customer responsibilities.",
    updated: "2026-11-04",
    blocks: [
      {
        type: "p",
        text: "ArQonnect is an independent software provider. WhatsApp, Instagram, Facebook, and Messenger are Meta products and marks. ArQonnect does not claim affiliation, endorsement, or official Meta partner status unless a verified program status and approved wording exist.",
      },
      { type: "h2", text: "1. Connection model" },
      {
        type: "p",
        text: "Customers authorize ArQonnect (and, where applicable, WhatsApp Business API infrastructure partners) to perform selected messaging actions on selected Meta assets via OAuth / Embedded Signup and customer-approved permissions. The provider route is shown at connection time in the product.",
      },
      { type: "h2", text: "2. Asset ownership" },
      {
        type: "p",
        text: "Business Portfolio, WABA, phone numbers, Instagram professional accounts, and Facebook Pages remain under the customer's Meta account and control unless a separate written arrangement says otherwise. Disconnecting ArQonnect stops new API actions through our product; it does not delete those Meta assets.",
      },
      { type: "h2", text: "3. Customer obligations" },
      {
        type: "ul",
        items: [
          "Accept applicable Meta and WhatsApp Business terms.",
          "Maintain admin control of connected Meta assets.",
          "Obtain channel-specific opt-in, use approved templates, and honour opt-outs.",
          "Follow the Acceptable Use Policy and Meta messaging / commerce policies.",
        ],
      },
      { type: "h2", text: "4. Availability" },
      {
        type: "p",
        text: "Meta may approve, reject, restrict, suspend, or change APIs. ArQonnect cannot guarantee verification, App Review outcomes, message delivery, or Meta uptime.",
      },
    ],
  },
  {
    slug: "messaging-consent",
    title: "Messaging Consent Guidelines",
    description:
      "Opt-in, opt-out, messaging windows, and broadcast rules for ArQonnect customers.",
    updated: "2026-11-04",
    blocks: [
      {
        type: "p",
        text: "These guidelines apply to business-initiated messages sent through ArQonnect on WhatsApp, Instagram, Messenger, and website chat. Channel rules differ.",
      },
      { type: "h2", text: "1. Opt-in" },
      {
        type: "ul",
        items: [
          "Business-initiated WhatsApp template messages require prior opt-in permitted by Meta's WhatsApp Business Policy.",
          "Purchased, rented, or scraped contact lists are prohibited.",
          "Retain proof of consent and produce it on request.",
        ],
      },
      { type: "h2", text: "2. Opt-out" },
      {
        type: "p",
        text: "After a valid opt-out, further business-initiated sends stop immediately at the send gate. Audience and campaign syncs must reflect the suppression within one business day.",
      },
      { type: "h2", text: "3. Messaging windows" },
      {
        type: "p",
        text: "WhatsApp free-form replies follow Meta's WhatsApp customer-care messaging window. Instagram and Messenger use their own entry points and windows.",
      },
      { type: "h2", text: "4. Broadcasts" },
      {
        type: "ul",
        items: [
          "Only opted-in audiences and approved template content.",
          "Respect Meta quality / throughput tiers and any ArQonnect plan or safety caps. Cap figures are not automatically Meta's universal limits.",
          "No number rotation or evasion of rate or quality limits.",
        ],
      },
    ],
  },
  {
    slug: "imprint",
    title: "Legal Notice",
    description:
      "Legal identity and contact details for ArQonnect.",
    updated: "2026-11-04",
    blocks: [
      {
        type: "p",
        text: "This Legal Notice identifies the operator of the ArQonnect service. Final registered-entity details must match invoices, checkout, Meta/YCloud applications, and counsel-approved records.",
      },
      { type: "h2", text: "1. Operator" },
      {
        type: "ul",
        items: [
          "Legal name: M/S ArQonnect",
          "Trade name: ArQonnect",
          "Registered address: HOUSE NO 691-A1 Haider Road Township, Lahore, Punjab 54000, Pakistan",
          "Phone: +923204525049",
          "Website: https://www.arqonnect.io",
          "App: https://app.arqonnect.io",
          "Demo: demo@arqonnect.io",
          "Support: support@arqonnect.io",
          "General: info@arqonnect.io",
          "Privacy / compliance: Compliance@arqonnect.io",
        ],
      },
      { type: "h2", text: "2. Independence" },
      {
        type: "p",
        text: "ArQonnect is an independent software provider. It is not a bank, payment institution, or licensed telecommunications carrier. It is not affiliated with or endorsed by Meta Platforms, Inc. Message delivery on WhatsApp, Instagram, and Messenger uses Meta's Business Messaging APIs and authorised infrastructure partners disclosed in our Privacy Policy.",
      },
      { type: "h2", text: "3. Payments" },
      {
        type: "p",
        text: "Subscription orders are conducted by our online reseller Paddle.com, which is the Merchant of Record for those orders. See Terms and Refund Policy.",
      },
    ],
  },
];

export function getLegalDoc(slug: string): LegalDoc | undefined {
  return LEGAL_DOCS.find((d) => d.slug === slug);
}

export function getAllLegalSlugs(): string[] {
  return LEGAL_DOCS.map((d) => d.slug);
}
