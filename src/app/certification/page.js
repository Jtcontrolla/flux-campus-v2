export default function CertificationPage() {
  const eligibility = [
    "Complete 90% of live sessions",
    "Submit all required assignments",
    "Build and ship the capstone project",
    "Peer feedback round",
  ];

  return (
    <section className="bg-[#f8f8f8] py-20">
      <div className="mx-auto max-w-6xl px-6">
        {/* Heading */}
        <div className="max-w-2xl">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[3px] text-blue-500">
            Certification
          </p>

          <h1 className="text-4xl font-bold leading-tight text-gray-900 md:text-5xl">
            Credentials that{" "}
            <span className="bg-gradient-to-r from-violet-600 to-pink-400 bg-clip-text text-transparent">
              prove what you
            </span>
            <br />
            <span className="text-blue-600">can do.</span>
          </h1>

          <p className="mt-4 text-sm text-gray-500">
            Earned by completing a live cohort, projects and a capstone.
          </p>
        </div>

        {/* Content */}
        <div className="mt-16 grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          {/* Certificate Card */}
          <div className="max-w-md rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
            {/* Icon */}
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-violet-200 overflow-hidden">
              <img src="/Icons/SVG.png" />
            </div>
            <p className="mt-6 text-[10px] font-semibold uppercase tracking-[2px] text-gray-400">
              Certificate of Completion
            </p>

            <h2 className="mt-2 text-3xl font-bold text-gray-900">
              Flux Campus
            </h2>

            <p className="mt-3 text-sm text-gray-500">
              Awarded to learners who complete the cohort and capstone.
            </p>

            {/* Gradient Bar */}
            <div className="mt-8 h-1.5 w-28 overflow-hidden rounded-full bg-gray-200">
              <div className="h-full w-full bg-gradient-to-r from-blue-500 via-violet-500 to-pink-400" />
            </div>
          </div>

          {/* Eligibility */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900">Eligibility</h3>

            <ul className="mt-6 space-y-4">
              {eligibility.map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-600">
                  <span className="mt-1 text-violet-600">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <button className="mt-8 rounded-full bg-gradient-to-r from-blue-600 via-violet-600 to-pink-500 px-7 py-3 text-sm font-semibold text-white shadow-md transition hover:scale-105">
              Start a course
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
