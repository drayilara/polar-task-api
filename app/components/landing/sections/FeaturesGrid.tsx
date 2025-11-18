import { Reveal } from '../shared/Reveal';
import { CaptureIcon, OrganizeIcon, CollabIcon, WorkspaceIcon, AICopilotIcon, FileUploadIcon, IntegrationsIcon, TaskImportIcon, SharedInboxIcon } from '../icons/feature-icons';

const features = [
  {
    title: 'Capture tasks instantly',
    desc: 'Turn client emails into tasks with one click. Keep sender, subject, and full thread context attached automatically.',
    icon: <CaptureIcon />,
    comingSoon: false,
  },
  {
    title: 'Stay organized in Gmail',
    desc: 'Kanban boards or list view, quick filters for Today and Overdue, keyboard-first and blazingly fast.',
    icon: <OrganizeIcon />,
    comingSoon: false,
  },
  {
    title: 'Team collaboration',
    desc: 'Assign owners, add comments and links, and keep everyone on the same page without leaving the inbox.',
    icon: <CollabIcon />,
    comingSoon: false,
  },
  {
    title: 'Shared inbox',
    desc: 'Manage team emails together. Share inboxes across your team to collaborate on client communications and never miss an important message.',
    icon: <SharedInboxIcon />,
    comingSoon: true,
  },
  {
    title: 'Workspaces & Projects',
    desc: 'Group work by client or project type. Organize client deliverables and internal work in separate spaces that scale with your team.',
    icon: <WorkspaceIcon />,
    comingSoon: false,
  },
  {
    title: 'AI-powered assistance',
    desc: 'Get smart suggestions for task breakdowns, priority recommendations, and automated scheduling. Let AI handle the busywork.',
    icon: <AICopilotIcon />,
    comingSoon: false,
  },
  {
    title: 'Attach files seamlessly',
    desc: 'Drop client files, mockups, and deliverables directly into tasks. Keep all your work context in one place, right in Gmail.',
    icon: <FileUploadIcon />,
    comingSoon: false,
  },
  {
    title: 'Capture from anywhere',
    desc: 'Turn Slack messages, docs, and other tools into tasks instantly. Connect all your client communication channels into one unified system.',
    icon: <IntegrationsIcon />,
    comingSoon: false,
  },
  {
    title: 'Import your tasks',
    desc: 'Migrate from Asana, Trello, Todoist, or CSV. Bring your existing client work into PolarTask without starting from scratch.',
    icon: <TaskImportIcon />,
    comingSoon: false,
  },
];

export function FeaturesGrid() {
  return (
    <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <Reveal>
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-center mb-4">
            Everything you need to manage client projects in Gmail
          </h2>
          <p className="text-slate-600 text-center max-w-2xl mx-auto mb-12">
            Built for creative and service teams who manage client work through email
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {features.map((feature, idx) => (
              <Reveal key={feature.title} delay={idx * 60}>
                <div className="group relative rounded-2xl border border-slate-200 bg-white shadow-elev-1 p-8 hover:shadow-[0_20px_40px_rgba(79,70,229,0.15)] hover:-translate-y-2 hover:scale-[1.02] transition-all duration-[220ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] overflow-hidden">
                  {/* Shimmer overlay */}
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-[800ms] ease-out pointer-events-none">
                    <div className="h-full w-1/2 bg-gradient-to-r from-transparent via-indigo-200/30 to-transparent skew-x-12" />
                  </div>

                  <div className="flex items-start justify-between mb-4 relative z-10">
                    <div className={`w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 transition-all duration-[220ms] group-hover:-translate-y-1 ${idx % 2 === 0 ? 'group-hover:rotate-3' : 'group-hover:-rotate-3'}`}>
                      {feature.icon}
                    </div>
                    {feature.comingSoon && (
                      <span className="inline-flex items-center rounded-full bg-violet-50 px-2.5 py-1 text-xs font-medium text-violet-700 group-hover:scale-[1.05] transition-transform duration-[220ms]">
                        Coming soon
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-semibold mb-3 relative z-10">{feature.title}</h3>
                  <p className="text-slate-600 leading-relaxed relative z-10">{feature.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Changelog link */}
          <div className="mt-12 text-center">
            <a
              href="/changelog"
              className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-500 font-medium transition-colors duration-[120ms]"
            >
              <span>View our product changelog</span>
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
