import { ArrowUpRight, MapPin } from "lucide-react";
import TiltCard from "@/components/motion/TiltCard";

export function JobCard({ title, company, type, location, url }) {
  return (
    <TiltCard as="article" max={5} className="glass sheen flex h-full flex-col justify-between rounded-[26px] p-7">
      <div>
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">{type}</span>
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-ink font-display text-sm font-bold text-bg" aria-hidden="true">
            {company.slice(0, 1)}
          </span>
        </div>
        <h3 className="mt-6 line-clamp-2 font-display text-xl font-bold leading-snug text-ink">{title}</h3>
        <p className="mt-1 text-muted">{company}</p>
        <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-subtle">
          <MapPin aria-hidden="true" size={14} />
          {location}
        </p>
      </div>
      <a href={url} target="_blank" rel="noopener noreferrer" className="btn btn-glass mt-7 w-full" aria-label={`Apply for ${title} at ${company}`}>
        Apply
        <ArrowUpRight aria-hidden="true" size={16} />
      </a>
    </TiltCard>
  );
}
