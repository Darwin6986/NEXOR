import Link from "next/link";

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  href: string;
  ctaLabel?: string;
  accent?: string;
}

export default function ServiceCard({
  icon,
  title,
  description,
  href,
  ctaLabel = "Más información",
  accent = "cyan",
}: ServiceCardProps) {
  return (
    <div className="group card-glass p-8 hover:border-cyan-400/20 hover:bg-navy-800/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-400/5">
      <div className="w-12 h-12 rounded-xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center mb-6 group-hover:bg-cyan-400/20 group-hover:border-cyan-400/40 transition-all duration-300">
        <div className="text-cyan-400 w-6 h-6">{icon}</div>
      </div>

      <h3 className="font-display font-700 text-white text-xl mb-3 group-hover:text-cyan-100 transition-colors">
        {title}
      </h3>
      <p className="text-slate-400 text-sm leading-relaxed mb-6 font-body font-300">
        {description}
      </p>

      <Link
        href={href}
        className="inline-flex items-center gap-2 text-cyan-400 text-sm font-body font-500 hover:gap-3 transition-all duration-200 group/link"
      >
        {ctaLabel}
        <svg
          className="w-4 h-4 group-hover/link:translate-x-1 transition-transform duration-200"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </Link>
    </div>
  );
}
