import { Reveal } from '../shared/Reveal';
import { GmailIcon } from '../../icons/gmail';
import { CalendarIcon } from '../../icons/calendar';
import { DriveIcon } from '../../icons/drive';

interface IntegrationCardProps {
  icon: React.ReactNode;
  title: string;
  desc: string;
}

function IntegrationCard({ icon, title, desc }: IntegrationCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-elev-1 p-6 text-center hover:shadow-elev-2 transition-shadow duration-[180ms]">
      <div className="flex items-center justify-center h-16 mb-4">
        {icon}
      </div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-slate-600 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}

export function Integrations() {
  return (
    <section id="integrations" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <Reveal>
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-center mb-4">
            Works with your tools
          </h2>
          <p className="text-slate-600 text-center max-w-2xl mx-auto mb-12">
            Seamlessly integrates with the Google Workspace tools you already use
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <IntegrationCard
              icon={<GmailIcon />}
              title="Gmail"
              desc="Create and manage tasks directly from your Gmail inbox with full email context."
            />
            <IntegrationCard
              icon={<CalendarIcon />}
              title="Google Calendar"
              desc="Sync task deadlines with your calendar for better time management."
            />
            <IntegrationCard
              icon={<DriveIcon />}
              title="Google Drive"
              desc="Attach Drive files to tasks and keep all related documents in one place."
            />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
