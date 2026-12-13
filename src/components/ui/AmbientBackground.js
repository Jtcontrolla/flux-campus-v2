// Fixed ambient light field behind every page. Radial gradients (no blur
// filters) on their own compositor layers keep it cheap to animate.
export default function AmbientBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[var(--bg)]" />
      <div
        className="animate-float absolute -left-[20vw] -top-[25vh] h-[80vh] w-[80vw] rounded-full"
        style={{ background: "radial-gradient(closest-side, var(--ambient-1), transparent)", animationDuration: "18s" }}
      />
      <div
        className="animate-float absolute -right-[25vw] top-[20vh] h-[90vh] w-[70vw] rounded-full"
        style={{ background: "radial-gradient(closest-side, var(--ambient-2), transparent)", animationDuration: "24s", animationDelay: "-6s" }}
      />
      <div
        className="absolute -bottom-[30vh] left-[10vw] h-[70vh] w-[80vw] rounded-full"
        style={{ background: "radial-gradient(closest-side, var(--ambient-3), transparent)" }}
      />
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_10%,transparent_70%)]" />
    </div>
  );
}
