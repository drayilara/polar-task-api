import { Metadata } from 'next';
import { Navbar } from '../components/landing/sections/Navbar';
import { Footer } from '../components/landing/sections/Footer';

export const metadata: Metadata = {
  title: 'Privacy Policy | PolarTask',
  description: 'Learn how PolarTask collects, uses, and protects your information.',
};

export default function PrivacyPolicy() {
  const updated = "October 18, 2025"
  const org = {
    name: "PolarTask",
    website: "https://polartask.cc",
    email: "sodiq@polartask.cc",
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar isLandingPage={false} />

      {/* Hero Section */}
      <div className="bg-gradient-to-b from-white to-slate-50 relative">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">Privacy Policy</h1>
          <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto">
            We take your privacy seriously and are committed to protecting your data. We never sell your information and only collect what's necessary to provide you with the best experience.
          </p>
        </div>
        {/* Gradient border */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
      </div>

      {/* Body */}
      <main className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Quick Summary */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm mb-6">
          <p className="text-slate-700 leading-relaxed mb-4">
            Our lawyers drafted the detailed agreement below, but here's a quick summary that's easier to digest.
            It's still your responsibility to know and understand the full agreement, so please don't hesitate
            to reach out to us at <a href={`mailto:${org.email}`} className="text-indigo-600 hover:text-indigo-700 underline">{org.email}</a> with any questions.
          </p>
          <div className="grid sm:grid-cols-2 gap-4 mt-6">
            <QuickFact title="What we collect" text="Account info, task data, usage analytics, and device information" />
            <QuickFact title="What we use it for" text="Providing services, improving features, and sending notifications" />
            <QuickFact title="Who we share with" text="Only trusted service providers (Firebase, Resend, PostHog, Vercel)" />
            <QuickFact title="Your rights" text="Access, correct, delete, or export your data anytime" />
          </div>
        </section>

        {/* Table of Contents */}
        <nav aria-label="Table of contents" className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm mb-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">What's on this page</h2>
          <ol className="grid sm:grid-cols-2 gap-x-8 gap-y-2 text-sm text-slate-700 list-decimal pl-5">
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
              <li key={href as string}>
                <a className="text-indigo-600 hover:text-indigo-700 hover:underline" href={`#${href}`}>
                  {label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {/* Effective Date */}
        <div className="text-sm text-slate-600 mb-8">
          <strong>Effective Date:</strong> {updated}
        </div>

        {/* Intro */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm mb-6">
          <p className="text-slate-700 leading-relaxed mb-4">
            This Privacy Policy explains how {org.name} ("<strong>PolarTask</strong>", "<strong>we</strong>", "<strong>us</strong>", or "<strong>our</strong>") collects, uses, and shares information about you when you use our Chrome extension, websites, and services (collectively, the "<strong>Services</strong>").
            By using the Services, you agree to this Privacy Policy.
          </p>
          <div className="mt-4 pt-4 border-t border-slate-200">
            <p className="text-sm text-slate-600 mb-2"><strong>Contact Information:</strong></p>
            <ul className="text-sm text-slate-600 space-y-1">
              <li>Email: <a href={`mailto:${org.email}`} className="text-indigo-600 hover:text-indigo-700 underline">{org.email}</a></li>
              <li>Website: <a href={org.website} className="text-indigo-600 hover:text-indigo-700 underline" target="_blank" rel="noreferrer">{org.website}</a></li>
            </ul>
          </div>
        </section>

        {/* Main Sections */}
        <Section id="what-we-collect" title="Information we collect">
          <p className="mb-4">We collect information in three ways: you provide it to us, we collect it automatically when you use the Services, and we receive it from third parties.</p>
          <div className="grid gap-4">
            <Card title="Information you provide">
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Account details</strong> — name, email address, and profile photo from your Google account when you sign in.</li>
                <li><strong>Workspace & task content</strong> — tasks, descriptions, comments, assignees, due dates, attachments, links to emails, and other data you create or upload.</li>
                <li><strong>Preferences</strong> — notification settings and workspace configurations.</li>
                <li><strong>Support & feedback</strong> — information you send through our help and feedback forms, including your browser type and usage context.</li>
              </ul>
            </Card>
            <Card title="Information collected automatically">
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Usage data</strong> — features used, clicks, page views, and actions within the extension to help us improve performance and user experience (collected via PostHog).</li>
                <li><strong>Device & log data</strong> — browser type, operating system, extension version, and timestamps.</li>
                <li><strong>Chrome extension storage</strong> — local preferences and settings stored in your browser.</li>
              </ul>
            </Card>
            <Card title="Information from third parties">
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Google OAuth</strong> — when you sign in with Google, we receive your email address, name, and profile photo.</li>
                <li><strong>Gmail integration</strong> — when you link emails to tasks, we store references to those emails within your workspace.</li>
              </ul>
            </Card>
          </div>
        </Section>

        <Section id="how-we-use" title="How we use information">
          <p className="mb-3">We, or our service providers, use your information for various purposes depending on the types of information we have collected from and about you, in order to:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Provide, secure, and maintain the Services, including task management and workspace collaboration.</li>
            <li>Send service-related communications such as workspace invitations, task assignments, completion notifications, and due date reminders.</li>
            <li>Personalize features, such as your workspace views, task filters, and notification preferences.</li>
            <li>Monitor performance, analyze usage patterns, fix bugs, and develop new features.</li>
            <li>Prevent, detect, and investigate fraud, abuse, or security incidents.</li>
            <li>Comply with legal obligations and enforce our terms and policies.</li>
          </ul>
        </Section>

        <Section id="sharing" title="Sharing & disclosure">
          <p className="mb-3">We share information only as described below:</p>
          <ul className="list-disc pl-5 space-y-3">
            <li>
              <strong>Service providers</strong> — trusted vendors who process data on our behalf:
              <ul className="list-disc pl-5 mt-2 space-y-1 text-slate-600">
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
          <p className="mb-3">PolarTask integrates with Gmail to help you manage tasks from your inbox. When you use this integration:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>We only access Gmail data when you explicitly attach an email to a task.</li>
            <li>We store references to email attachments, but do not store the full email content.</li>
            <li>You can remove email attachments from tasks at any time.</li>
            <li>We use Google OAuth for authentication, which is governed by Google's privacy policy.</li>
          </ul>
        </Section>

        <Section id="retention" title="Data retention">
          <p className="mb-3">We keep personal data only as long as necessary to provide the Services and comply with our legal obligations.</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Account data is retained while your account is active.</li>
            <li>When you delete your account, we permanently delete your personal information and workspace data within 30 days.</li>
            <li>Deleted tasks and content may remain in backups for up to 90 days before being permanently purged.</li>
            <li>Support requests and feedback may be retained longer for product improvement purposes.</li>
          </ul>
        </Section>

        <Section id="security" title="Security">
          <p className="mb-3">We use technical and organizational measures designed to protect your information:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Data is encrypted in transit using HTTPS.</li>
            <li>Data is stored securely in Google Firebase with access controls.</li>
            <li>We regularly monitor for security vulnerabilities.</li>
            <li>Access to personal data is limited to authorized personnel only.</li>
          </ul>
          <p className="mt-4 text-sm text-slate-600">
            No method of transmission or storage is 100% secure. If we learn of a security breach, we will notify affected users as required by law.
          </p>
        </Section>

        <Section id="rights" title="Your rights">
          <p className="mb-3">Subject to applicable law, you may have the right to:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Access</strong> — request a copy of your personal data.</li>
            <li><strong>Correct</strong> — update inaccurate information through your account settings.</li>
            <li><strong>Delete</strong> — request deletion of your personal data by deleting your account in the extension settings.</li>
            <li><strong>Opt out</strong> — disable email notifications in your account settings.</li>
            <li><strong>Data portability</strong> — request your data in a portable format.</li>
          </ul>
          <div className="mt-4 p-4 bg-slate-50 rounded-xl border border-slate-200">
            <p className="text-sm"><strong>California residents:</strong> You may have additional rights under the CCPA/CPRA. We do not sell personal information.</p>
            <p className="text-sm mt-2"><strong>EEA/UK residents:</strong> You may have additional rights under GDPR, including the right to lodge a complaint with your local supervisory authority.</p>
          </div>
          <p className="mt-4 text-sm text-slate-600">
            To exercise your rights, contact us at <a href={`mailto:${org.email}`} className="text-indigo-600 hover:text-indigo-700 underline">{org.email}</a>
          </p>
        </Section>

        <Section id="children" title="Children's privacy">
          <p>
            The Services are not directed to children under 13. We do not knowingly collect personal information from children.
            If you believe a child has provided us information, contact us and we will take appropriate steps to delete it.
          </p>
        </Section>

        <Section id="changes" title="Changes to this policy">
          <p>
            We may update this Privacy Policy from time to time. If we make material changes, we will notify you by email
            or through the extension and update the "Effective Date" above. Continued use of the Services after changes
            constitutes acceptance of the updated policy.
          </p>
        </Section>

        <Section id="contact" title="How to contact us">
          <p className="mb-3">If you have any questions about this Privacy Policy or our privacy practices, please contact us:</p>
          <ul className="space-y-2">
            <li className="flex items-start gap-2">
              <strong className="text-slate-900 min-w-[80px]">Email:</strong>
              <a href={`mailto:${org.email}`} className="text-indigo-600 hover:text-indigo-700 underline">
                {org.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <strong className="text-slate-900 min-w-[80px]">Website:</strong>
              <a href={org.website} className="text-indigo-600 hover:text-indigo-700 underline" target="_blank" rel="noreferrer">
                {org.website}
              </a>
            </li>
          </ul>
        </Section>
      </main>

      <Footer />

      {/* Smooth Scroll */}
      <style>{`
        html:focus-within { scroll-behavior: smooth; }
      `}</style>
    </div>
  );
}

/* ---------- Page Components ---------- */
function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="mb-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm scroll-mt-20"
    >
      <h2 id={`${id}-title`} className="text-2xl font-bold text-slate-900 mb-4">
        {title}
      </h2>
      <div className="text-slate-700 leading-relaxed">{children}</div>
    </section>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
      <h3 className="text-base font-semibold text-slate-900 mb-3">{title}</h3>
      <div className="text-slate-700 leading-relaxed">{children}</div>
    </div>
  );
}

function QuickFact({ title, text }: { title: string; text: string }) {
  return (
    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
      <h3 className="text-sm font-semibold text-slate-900 mb-1">{title}</h3>
      <p className="text-sm text-slate-600">{text}</p>
    </div>
  );
}
