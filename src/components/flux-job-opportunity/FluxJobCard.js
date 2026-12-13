import { Mail, MapPin } from "lucide-react";
import TiltCard from "@/components/motion/TiltCard";

function relativeTime(dateString, now) {
  const diffDays = Math.floor(Math.abs(now - new Date(dateString)) / 86400000);
  if (diffDays === 0) return "Posted today";
  if (diffDays === 1) return "Posted 1 day ago";
  return `Posted ${diffDays} days ago`;
}

export function FluxJobCard({ type, title, description, location, postedAt, applyHref, now }) {
  return (
    <TiltCard as="article" max={5} className="glass sheen flex h-full flex-col justify-between rounded-[26px] p-7">
      <div>
        <span className="rounded-full bg-brand px-3 py-1 font-mono text-[0.66rem] uppercase tracking-[0.12em] text-white">{type}</span>
        <h3 className="mt-6 font-display text-xl font-bold leading-snug text-ink">{title}</h3>
        <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-subtle">
          <span className="inline-flex items-center gap-1">
            <MapPin aria-hidden="true" size={14} />
            {location}
          </span>
          <span aria-hidden="true">•</span>
          <span>Internship</span>
          {now ? (
            <>
              <span aria-hidden="true">•</span>
              <span className="font-medium text-brand">{relativeTime(postedAt, now)}</span>
            </>
          ) : null}
        </p>
        <p className="mt-4 leading-relaxed text-muted">{description}</p>
      </div>
      <a href={applyHref} className="btn btn-primary mt-7 w-full" aria-label={`Apply for ${title}`}>
        <Mail aria-hidden="true" size={16} />
        Apply
      </a>
    </TiltCard>
  );
}
