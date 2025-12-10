import { Reveal } from '../shared/Reveal';

export function VideoSection() {
  return (
    <section id="video" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <Reveal>
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-center mb-3">
            See it in action
          </h2>
          <p className="text-slate-600 text-center max-w-2xl mx-auto mb-8">
            Watch how PolarTask transforms your Gmail into a powerful task management system
          </p>
          <div className="max-w-4xl mx-auto rounded-2xl border border-slate-200 bg-white shadow-elev-2 overflow-hidden">
            <div className="aspect-video bg-slate-100">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/3Scb6BAUXdE"
                title="PolarTask Demo"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
