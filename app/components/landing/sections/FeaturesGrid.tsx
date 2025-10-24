import { Reveal } from '../shared/Reveal';
import { CaptureIcon, OrganizeIcon, CollabIcon, WorkspaceIcon } from '../icons/feature-icons';

const features = [
  {
    title: 'Capture tasks instantly',
    desc: 'Turn emails into tasks with one click. Keep sender, subject, and thread context attached automatically.',
    icon: <CaptureIcon />,
  },
  {
    title: 'Stay organized in Gmail',
    desc: 'Kanban boards or list view, quick filters for Today and Overdue, keyboard-first and blazingly fast.',
    icon: <OrganizeIcon />,
  },
  {
    title: 'Team collaboration',
    desc: 'Assign owners, add comments and links, and keep everyone on the same page without leaving the inbox.',
    icon: <CollabIcon />,
  },
  {
    title: 'Workspaces & Projects',
    desc: 'Group work by team or client. Projects roll up into workspaces so focus scales with your company.',
    icon: <WorkspaceIcon />,
  },
];

export function FeaturesGrid() {
  return (
    <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <Reveal>
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-center mb-4">
            Everything you need to stay on top of work
          </h2>
          <p className="text-slate-600 text-center max-w-2xl mx-auto mb-12">
            Powerful features designed for modern teams who live in their inbox
          </p>

          <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
            {features.map((feature, idx) => (
              <Reveal key={feature.title} delay={idx * 60}>
                <div className="rounded-2xl border border-slate-200 bg-white shadow-elev-1 p-8 hover:shadow-elev-2 transition-shadow duration-[180ms]">
                  <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
