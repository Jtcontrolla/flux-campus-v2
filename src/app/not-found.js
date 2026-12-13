import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FcMark } from "@/components/brand/BrandMark";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="relative flex min-h-[80vh] items-center overflow-x-clip pb-20 pt-36">
      <div className="container-x text-center">
        <div className="relative mx-auto flex h-40 w-40 items-center justify-center">
          <span aria-hidden="true" className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-brand/40" />
          <div className="glass-strong animate-float flex h-28 w-28 items-center justify-center rounded-[30px]">
            <FcMark height={44} />
          </div>
        </div>
        <p className="mt-10 font-mono text-sm uppercase tracking-[0.2em] text-brand">Error 404</p>
        <h1 className="mt-3 font-display text-5xl font-bold text-ink sm:text-6xl">This page took a different course.</h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-muted">The link may be broken or the page may have moved.</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn btn-primary">
            Back to home
            <span className="btn-orb">
              <ArrowRight aria-hidden="true" size={15} />
            </span>
          </Link>
          <Link href="/courses" className="btn btn-glass">
            Explore courses
          </Link>
        </div>
      </div>
    </main>
  );
}
