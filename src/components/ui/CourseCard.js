import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, Gauge } from "lucide-react";
import TiltCard from "@/components/motion/TiltCard";
import { getCourseDetailContent } from "@/lib/courseDetail";
import { getLiveCourseImage } from "@/lib/liveImages";

export default function CourseCard({ course, index, className = "", headingLevel = "h3", priority = false, ...props }) {
  const { price, format } = getCourseDetailContent(course);
  const Heading = headingLevel;

  return (
    <TiltCard
      as="article"
      max={6}
      className={`glass sheen flex h-full flex-col overflow-hidden rounded-[28px] p-2.5 ${className}`}
      {...props}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-[22px]">
        <Image
          src={getLiveCourseImage(course.category, course.slug)}
          alt={`${course.title} course at Flux Campus`}
          fill
          priority={priority}
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 400px"
          className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover/tilt:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/0 to-black/0" />
        <span className="glass-strong absolute left-3 top-3 rounded-full px-3 py-1 font-mono text-[0.66rem] font-medium uppercase tracking-[0.14em] text-ink">
          {course.category}
        </span>
        {typeof index === "number" ? (
          <span className="absolute right-4 top-3 font-display text-sm font-semibold text-white/85">
            {String(index + 1).padStart(2, "0")}
          </span>
        ) : null}
        <span className="absolute bottom-3 left-3 rounded-full bg-black/45 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
          {format}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-3.5 pb-3 pt-5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-muted">
          <span className="inline-flex items-center gap-1.5">
            <Gauge aria-hidden="true" size={13} className="text-brand" />
            {course.level}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock aria-hidden="true" size={13} className="text-brand" />
            {course.duration}
          </span>
        </div>
        <Heading className="mt-3 font-display text-xl font-bold leading-snug text-ink">{course.title}</Heading>
        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted">{course.description}</p>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
          <div>
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-subtle">Tuition</p>
            <p className="font-display text-lg font-bold text-ink">{price}</p>
          </div>
          <Link
            href={`/courses/${course.slug}`}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-ink pl-4 pr-1.5 text-sm font-semibold text-[var(--bg)] transition-all duration-300 hover:bg-brand hover:text-white after:absolute after:inset-0 after:content-['']"
            aria-label={`View course: ${course.title}`}
          >
            View course
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-white transition-transform duration-500 group-hover/tilt:rotate-45">
              <ArrowUpRight aria-hidden="true" size={16} />
            </span>
          </Link>
        </div>
      </div>
    </TiltCard>
  );
}
