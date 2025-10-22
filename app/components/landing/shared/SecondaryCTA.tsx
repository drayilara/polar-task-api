export function SecondaryCTA({
  href = '#',
  label = 'Learn more'
}: {
  href?: string;
  label?: string
}) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-base font-semibold text-slate-700 shadow-sm hover:bg-slate-50 hover:shadow-md active:scale-[0.98] transition-all duration-d1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
    >
      <span>{label}</span>
    </a>
  );
}
