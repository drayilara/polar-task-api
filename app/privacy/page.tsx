import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy | PolarTask',
  description: 'Learn how PolarTask collects, uses, and protects your information.',
}

export default function PrivacyPolicy() {
  const updated = "October 18, 2025"
  const org = {
    name: "PolarTask",
    website: "https://polartask.cc",
    email: "sodiq@polartask.cc",
  }

  return (
    <div className="w-full bg-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur border-b border-slate-200">
        <div className="mx-auto max-w-4xl px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold text-slate-900">Privacy Policy</h1>
          <span className="text-xs text-slate-500">Last updated: {updated}</span>
        </div>
      </header>

      {/* Body */}
      <main className="mx-auto max-w-4xl px-4 py-6">
        {/* Intro */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm mb-4">
          <p className="text-sm text-slate-700">
            This Privacy Policy explains how {org.name} ("<strong>PolarTask</strong>", "<strong>we</strong>", "<strong>us</strong>", or "<strong>our</strong>") collects, uses, and shares information about you when you use our Chrome extension, websites, and services (collectively, the "<strong>Services</strong>").
            By using the Services, you agree to this Privacy Policy.
          </p>
          <ul className="mt-3 text-sm text-slate-700 list-disc pl-5">
            <li>Contact: <a href={`mailto:${org.email}`} className="underline decoration-slate-300 hover:decoration-slate-500">{org.email}</a></li>
            <li>Website: <a href={org.website} className="underline decoration-slate-300 hover:decoration-slate-500" target="_blank" rel="noreferrer">{org.website}</a></li>
          </ul>
        </section>

        {/* TOC */}
        <nav aria-label="Table of contents" className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm mb-4">
          <h2 className="text-sm font-semibold text-slate-900 mb-2">What's on this page</h2>
          <ol className="grid sm:grid-cols-2 gap-1 text-[13px] text-slate-700 list-decimal pl-4">
            {[
              ["what-we-collect", "Information we collect"],
              ["how-we-use", "How we use information"],
              ["sharing", "Sharing & disclosure"],
              ["integrations", "Integrations & third parties"],
              ["retention", "Data retention"],
              ["security", "Security"],
              ["rights", "Your rights"],
              ["children", "Children's privacy"],
              ["changes", "Changes to this policy"],
              ["contact", "How to contact us"],
            ].map(([href, label]) => (
              <li key={href as string}><a className="underline decoration-slate-300 hover:decoration-slate-500" href={`#${href}`}>{label}</a></li>
            ))}
          </ol>
        </nav>

        {/* Sections */}
        <Section id="what-we-collect" title="Information we collect">
          <p>We collect information in three ways: you provide it to us, we collect it automatically when you use the Services, and we receive it from third parties.</p>
          <div className="mt-3 grid gap-2">
            <Card title="Information you provide">
              <ul className="list-disc pl-5 space-y-1">
                <li><strong>Account details</strong> — name, email address, and profile photo from your Google account when you sign in.</li>
                <li><strong>Workspace & task content</strong> — tasks, descriptions, comments, assignees, due dates, attachments, links to emails, and other data you create or upload.</li>
                <li><strong>Preferences</strong> — notification settings and workspace configurations.</li>
                <li><strong>Support & feedback</strong> — information you send through our help and feedback forms, including your browser type and usage context.</li>
              </ul>
            </Card>
            <Card title="Information collected automatically">
              <ul className="list-disc pl-5 space-y-1">
                <li><strong>Usage data</strong> — features used, clicks, page views, and actions within the extension to help us improve performance and user experience (collected via PostHog).</li>
                <li><strong>Device & log data</strong> — browser type, operating system, extension version, and timestamps.</li>
                <li><strong>Chrome extension storage</strong> — local preferences and settings stored in your browser.</li>
              </ul>
            </Card>
            <Card title="Information from third parties">
              <ul className="list-disc pl-5 space-y-1">
                <li><strong>Google OAuth</strong> — when you sign in with Google, we receive your email address, name, and profile photo.</li>
                <li><strong>Gmail integration</strong> — when you link emails to tasks, we store references to those emails within your workspace.</li>
              </ul>
            </Card>
          </div>
        </Section>

        <Section id="how-we-use" title="How we use information">
          <ul className="list-disc pl-5 space-y-1">
            <li>Provide, secure, and maintain the Services, including task management and workspace collaboration.</li>
            <li>Send service-related communications such as workspace invitations, task assignments, completion notifications, and due date reminders.</li>
            <li>Personalize features, such as your workspace views, task filters, and notification preferences.</li>
            <li>Monitor performance, analyze usage patterns, fix bugs, and develop new features.</li>
            <li>Prevent, detect, and investigate fraud, abuse, or security incidents.</li>
            <li>Comply with legal obligations and enforce our terms and policies.</li>
          </ul>
        </Section>

        <Section id="sharing" title="Sharing & disclosure">
          <p>We share information only as described below:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Service providers</strong> — trusted vendors who process data on our behalf:
              <ul className="list-disc pl-5 mt-1">
                <li>Google Firebase (hosting and database storage)</li>
                <li>Resend (email delivery for invitations and notifications)</li>
                <li>PostHog (analytics)</li>
                <li>Vercel (hosting)</li>
              </ul>
            </li>
            <li><strong>Workspace members</strong> — information you share within your workspace (tasks, comments, assignments) is visible to other workspace members according to your workspace settings.</li>
            <li><strong>Legal reasons</strong> — if we believe disclosure is reasonably necessary to comply with the law, protect any person's safety, or protect {org.name}'s rights or property.</li>
            <li><strong>Business transfers</strong> — as part of a merger, acquisition, or sale of assets. We will continue to protect your information and notify you of any changes to this Privacy Policy.</li>
          </ul>
        </Section>

        <Section id="integrations" title="Integrations & third-party services">
          <p>PolarTask integrates with Gmail to help you manage tasks from your inbox. When you use this integration:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>We only access Gmail data when you explicitly attach an email to a task.</li>
            <li>We store references to email attachments, but do not store the full email content.</li>
            <li>You can remove email attachments from tasks at any time.</li>
            <li>We use Google OAuth for authentication, which is governed by Google's privacy policy.</li>
          </ul>
        </Section>

        <Section id="retention" title="Data retention">
          <p>We keep personal data only as long as necessary to provide the Services and comply with our legal obligations.</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Account data is retained while your account is active.</li>
            <li>When you delete your account, we permanently delete your personal information and workspace data within 30 days.</li>
            <li>Deleted tasks and content may remain in backups for up to 90 days before being permanently purged.</li>
            <li>Support requests and feedback may be retained longer for product improvement purposes.</li>
          </ul>
        </Section>

        <Section id="security" title="Security">
          <p>We use technical and organizational measures designed to protect your information:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Data is encrypted in transit using HTTPS.</li>
            <li>Data is stored securely in Google Firebase with access controls.</li>
            <li>We regularly monitor for security vulnerabilities.</li>
            <li>Access to personal data is limited to authorized personnel only.</li>
          </ul>
          <p className="mt-2 text-sm">No method of transmission or storage is 100% secure. If we learn of a security breach, we will notify affected users as required by law.</p>
        </Section>

        <Section id="rights" title="Your rights">
          <p>Subject to applicable law, you may have the right to:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Access</strong> — request a copy of your personal data.</li>
            <li><strong>Correct</strong> — update inaccurate information through your account settings.</li>
            <li><strong>Delete</strong> — request deletion of your personal data by deleting your account in the extension settings.</li>
            <li><strong>Opt out</strong> — disable email notifications in your account settings.</li>
            <li><strong>Data portability</strong> — request your data in a portable format.</li>
          </ul>
          <p className="mt-2"><strong>California residents:</strong> You may have additional rights under the CCPA/CPRA. We do not sell personal information.</p>
          <p className="mt-1"><strong>EEA/UK residents:</strong> You may have additional rights under GDPR, including the right to lodge a complaint with your local supervisory authority.</p>
          <p className="mt-2 text-sm">To exercise your rights, contact us at <a href={`mailto:${org.email}`} className="underline decoration-slate-300 hover:decoration-slate-500">{org.email}</a></p>
        </Section>

        <Section id="children" title="Children's privacy">
          <p>The Services are not directed to children under 13. We do not knowingly collect personal information from children. If you believe a child has provided us information, contact us and we will take appropriate steps to delete it.</p>
        </Section>

        <Section id="changes" title="Changes to this policy">
          <p>We may update this Privacy Policy from time to time. If we make material changes, we will notify you by email or through the extension and update the "Last updated" date above. Continued use of the Services after changes constitutes acceptance of the updated policy.</p>
        </Section>

        <Section id="contact" title="How to contact us">
          <ul className="text-sm text-slate-700 space-y-1">
            <li><strong>Email:</strong> <a href={`mailto:${org.email}`} className="underline decoration-slate-300 hover:decoration-slate-500">{org.email}</a></li>
            <li><strong>Website:</strong> <a href={org.website} className="underline decoration-slate-300 hover:decoration-slate-500" target="_blank" rel="noreferrer">{org.website}</a></li>
          </ul>
        </Section>
      </main>

      {/* Local styles */}
      <style>{`
        html:focus-within { scroll-behavior: smooth; }
        @media print {
          header { position: static !important; border: 0 !important; }
          .shadow-sm, .shadow, .shadow-md, .shadow-lg { box-shadow: none !important; }
          .bg-slate-50 { background: white !important; }
          a { text-decoration: none !important; color: inherit !important; }
        }
      `}</style>
    </div>
  )
}

/* ---------- Page primitives ---------- */
function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mb-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <header className="flex items-center gap-2 mb-2">
        <div className="grid place-items-center size-7 rounded-lg bg-slate-100 text-slate-600 border border-slate-200">
          <span className="text-sm">§</span>
        </div>
        <h2 id={`${id}-title`} className="text-base font-semibold text-slate-900">{title}</h2>
      </header>
      <div className="text-sm text-slate-700 space-y-2">{children}</div>
    </section>
  )
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3">
      <h3 className="text-[13px] font-semibold text-slate-900 mb-1">{title}</h3>
      <div className="text-sm text-slate-700">{children}</div>
    </div>
  )
}
