"use client";

import { AlertTriangle, CheckCircle2, Loader2, Send } from "lucide-react";
import SocialIcon from "@/components/ui/SocialIcon";
import { whatsappLink } from "@/lib/site";

export function SubmitButton({ status, children, loadingText = "Sending…" }) {
  const loading = status === "loading";
  return (
    <button type="submit" disabled={loading} aria-busy={loading} className="btn btn-primary w-full disabled:cursor-wait disabled:opacity-80">
      {loading ? <Loader2 aria-hidden="true" size={18} className="animate-spin" /> : null}
      {loading ? loadingText : children}
      {!loading ? (
        <span className="btn-orb">
          <Send aria-hidden="true" size={14} />
        </span>
      ) : null}
    </button>
  );
}

export function ErrorBanner({ status, message }) {
  if (status !== "error" || !message) return null;
  return (
    <div role="alert" className="flex items-start gap-3 rounded-2xl border border-danger/30 bg-danger/10 p-4 text-sm text-ink">
      <AlertTriangle aria-hidden="true" size={18} className="mt-0.5 shrink-0 text-danger" />
      <div>
        <p>{message}</p>
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-1.5 font-semibold text-brand hover:underline">
          <SocialIcon id="whatsapp" size={14} />
          Message us on WhatsApp instead
        </a>
      </div>
    </div>
  );
}

export function SuccessPanel({ title, body, onReset, resetLabel = "Send another" }) {
  return (
    <div role="status" aria-live="polite" className="flex flex-col items-center justify-center px-4 py-12 text-center">
      <span className="relative flex h-20 w-20 items-center justify-center">
        <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-[var(--success)] opacity-20 [animation-iteration-count:2]" />
        <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-[var(--success)] text-white">
          <CheckCircle2 aria-hidden="true" size={36} />
        </span>
      </span>
      <h3 className="mt-6 font-display text-2xl font-bold text-ink">{title}</h3>
      <p className="mt-2 max-w-sm text-muted">{body}</p>
      {onReset ? (
        <button type="button" onClick={onReset} className="btn btn-glass mt-7">
          {resetLabel}
        </button>
      ) : null}
    </div>
  );
}
