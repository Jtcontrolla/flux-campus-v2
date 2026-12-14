// Plain page canvas behind every route: solid theme background, no
// gradients or grid lines.
export default function AmbientBackground() {
  return <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 bg-[var(--bg)]" />;
}
